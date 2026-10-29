/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateUnitEconomics,
  calculateViralGrowth,
  evaluateCopywriting,
  getCurriculumModules,
  getHomeworkChallenges,
  getQuizQuestions,
  evaluateQuizSubmission,
  getMonetizationPlaybook
} from '../src/lib/marketingEngine.js';
import { logTelemetryEvent } from '../src/telemetry/firebaseLogger.js';

test('calculateUnitEconomics computes accurate funnel steps and healthy LTV:CAC ratio', () => {
  const result = calculateUnitEconomics({
    monthlyAdSpend: 1500,
    cpc: 0.75,
    landingPageCvr: 12,
    activationRate: 50,
    paidConversionRate: 10,
    monthlyArpu: 30,
    monthlyChurnRate: 5
  });

  // 1500 / 0.75 = 2000 visitors
  assert.equal(result.visitors, 2000);
  // 2000 * 0.12 = 240 signups
  assert.equal(result.signups, 240);
  // 240 * 0.50 = 120 activated
  assert.equal(result.activatedUsers, 120);
  // 120 * 0.10 = 12 paying customers
  assert.equal(result.payingCustomers, 12);
  // CAC = 1500 / 12 = 125
  assert.equal(result.cac, 125);
  // LTV = 30 / 0.05 = 600
  assert.equal(result.ltv, 600);
  // Ratio = 600 / 125 = 4.8
  assert.equal(result.ltvToCacRatio, 4.8);
  assert.equal(result.healthStatus, 'excellent');
});

test('calculateUnitEconomics diagnoses high churn and negative unit economics', () => {
  const highChurn = calculateUnitEconomics({
    monthlyAdSpend: 2000,
    cpc: 2.0,
    landingPageCvr: 10,
    activationRate: 50,
    paidConversionRate: 10,
    monthlyArpu: 15,
    monthlyChurnRate: 15
  });

  assert.equal(highChurn.healthStatus, 'critical');
  assert.ok(highChurn.bottleneck.includes('Retention'));
});

test('calculateViralGrowth computes K-Factor and multi-cycle organic expansion', () => {
  const viral = calculateViralGrowth({
    initialUsers: 1000,
    invitesPerUser: 4,
    inviteConversionRate: 30,
    cycles: 3
  });

  // K = 4 * 0.30 = 1.2
  assert.equal(viral.kFactor, 1.2);
  assert.equal(viral.isViral, true);
  assert.ok(viral.totalUsers > 3000);
  assert.equal(viral.history.length, 4);
});

test('evaluateCopywriting rewards specific metrics and strong CTAs over vague buzzwords', () => {
  const weak = evaluateCopywriting({
    headline: 'Yeni Nesil Çözüm',
    subheadline: 'Hemen deneyin',
    socialProof: '',
    ctaText: 'Gönder'
  });

  const strong = evaluateCopywriting({
    headline: 'Günde 2 Saat Harcadığınız İş Başvurularını 3 Dakikada Otomatikleştirin',
    subheadline: 'İş ilanındaki anahtar kelimeleri analiz edip ATS uyumlu CV üreten büyüme motoru. Kredi kartı gerekmez.',
    socialProof: '4.200+ mühendis kullanıyor (4.9/5)',
    ctaText: 'Ücretsiz Dene — 60 Saniyede CV Üret'
  });

  assert.ok(strong.totalScore > weak.totalScore);
  assert.ok(strong.totalScore >= 85);
  assert.equal(strong.grade.startsWith('A'), true);
});

test('getCurriculumModules returns all 8 structured marketing modules', () => {
  const modules = getCurriculumModules();
  assert.equal(modules.length, 8);
  for (const mod of modules) {
    assert.ok(mod.id);
    assert.ok(mod.title);
    assert.ok(mod.keyFormula);
    assert.ok(mod.actionItem);
  }
});

test('getHomeworkChallenges returns 4 actionable case study assignments', () => {
  const challenges = getHomeworkChallenges();
  assert.equal(challenges.length, 4);
  for (const hw of challenges) {
    assert.ok(hw.checklist.length >= 3);
    assert.ok(hw.sampleSolution.length > 20);
  }
});

test('evaluateQuizSubmission grades answers accurately', () => {
  const questions = getQuizQuestions();
  assert.equal(questions.length, 6);

  const perfectAnswers = {};
  for (const q of questions) {
    perfectAnswers[q.id] = q.correctIndex;
  }

  const evalResult = evaluateQuizSubmission(perfectAnswers);
  assert.equal(evalResult.scorePercent, 100);
  assert.equal(evalResult.passed, true);
});

test('logTelemetryEvent returns structured payload without throwing in Node runtime', async () => {
  const record = await logTelemetryEvent('telemetry_logs', 'unit_test_ping', { ok: true });
  assert.equal(record.appId, 'marketing-academy');
  assert.equal(record.eventName, 'unit_test_ping');
});

test('getMonetizationPlaybook returns all 3 actionable monetization baskets with templates', () => {
  const playbook = getMonetizationPlaybook();
  assert.equal(playbook.length, 3);
  for (const item of playbook) {
    assert.ok(item.id);
    assert.ok(item.title);
    assert.ok(item.targetProjects.length >= 4);
    assert.ok(item.stepByStep.length >= 3);
    assert.ok(item.sampleTemplate.body.length > 20);
  }
});
