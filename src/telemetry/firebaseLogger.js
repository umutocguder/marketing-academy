/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

const FIREBASE_PROJECT_ID = 'hopem-software-cloud';
const LOCAL_STORAGE_KEY = 'marketing_academy_telemetry_buffer';

/**
 * Non-blocking telemetry logger compliant with Rule 7 and Rule 18.
 * Stores events locally first (Local Data Custody) and attempts background cloud sync.
 *
 * @param {string} collectionName - Target Firestore collection
 * @param {string} eventName - Identifier of the telemetry event
 * @param {object} metadata - Event payload
 * @returns {Promise<object>} Created telemetry record
 */
export async function logTelemetryEvent(collectionName, eventName, metadata = {}) {
  const record = {
    appId: 'marketing-academy',
    collection: collectionName || 'telemetry_logs',
    eventName: String(eventName || 'unknown_event'),
    timestamp: new Date().toISOString(),
    metadata: metadata || {}
  };

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const existingRaw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      const buffer = existingRaw ? JSON.parse(existingRaw) : [];
      buffer.push(record);
      if (buffer.length > 200) {
        buffer.shift();
      }
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(buffer));
    }
  } catch {
    // Non-blocking fallback when storage is unavailable
  }

  try {
    if (typeof fetch === 'function') {
      const endpoint = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/${record.collection}`;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: {
            appId: { stringValue: record.appId },
            eventName: { stringValue: record.eventName },
            timestamp: { stringValue: record.timestamp },
            payload: { stringValue: JSON.stringify(record.metadata) }
          }
        })
      }).catch(() => {});
    }
  } catch {
    // Zero-crash guarantee: swallow network errors
  }

  return record;
}
