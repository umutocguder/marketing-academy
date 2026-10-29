/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import {
  calculateUnitEconomics,
  calculateViralGrowth,
  evaluateCopywriting,
  getCurriculumModules,
  getHomeworkChallenges,
  getQuizQuestions,
  evaluateQuizSubmission,
  getMonetizationPlaybook
} from './lib/marketingEngine.js';
import { logTelemetryEvent } from './telemetry/firebaseLogger.js';

const STORAGE_COMPLETED_MODULES = 'ma_completed_modules_v1';
const STORAGE_HOMEWORK_STATE = 'ma_homework_state_v1';

const COPY_PRESETS = {
  weak: {
    headline: 'Yeni Nesil Yenilikçi Yapay Zeka Çözümümüzle Tanışın',
    subheadline: 'İş süreçlerinizi optimize eden entegre ekosistem.',
    socialProof: 'Birçok mutlu müşteri tarafından tercih ediliyor.',
    ctaText: 'Gönder'
  },
  saas: {
    headline: 'Günde 2 Saat Harcadığınız İş Başvurularını 3 Dakikada Otomatikleştirin',
    subheadline: 'İş ilanındaki anahtar kelimeleri analiz edip ATS uyumlu CV üreten açık kaynaklı büyüme motoru. Kredi kartı gerekmez.',
    socialProof: '4.200+ yazılım mühendisi tarafından kullanılıyor (4.9/5 puan)',
    ctaText: 'Ücretsiz Dene — 60 Saniyede CV Üret'
  },
  mobile: {
    headline: 'Saha Ekibinizin Konum ve Mesai Takibini Sıfır Donanımla Canlı İzleyin',
    subheadline: 'QR ve GPS doğrulamalı mobil puantaj sistemiyle bordro hatalarını %94 azaltın. 14 gün ücretsiz deneyin.',
    socialProof: '350+ şantiye ve operasyon ekibi aktif kullanıyor',
    ctaText: 'Hemen Başla — 14 Gün Ücretsiz'
  }
};

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initTabs() {
  const buttons = document.querySelectorAll('[data-tab-target]');
  const panels = document.querySelectorAll('[data-tab-panel]');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-target');
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      panels.forEach((p) => {
        p.classList.toggle('hidden', p.getAttribute('data-tab-panel') !== target);
      });
      logTelemetryEvent('telemetry_logs', 'tab_switched', { tab: target });
    });
  });
}

function renderCurriculum() {
  const modules = getCurriculumModules();
  const completed = loadJson(STORAGE_COMPLETED_MODULES, []);
  const container = document.getElementById('curriculum-grid');
  const progressLabel = document.getElementById('curriculum-progress-label');
  const progressBar = document.getElementById('curriculum-progress-bar');

  if (!container) return;

  const pct = Math.round((completed.length / modules.length) * 100);
  if (progressLabel) {
    progressLabel.textContent = `${completed.length} / ${modules.length} Modül Tamamlandı (%${pct})`;
  }
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }

  container.innerHTML = modules
    .map((m) => {
      const isDone = completed.includes(m.id);
      return `
        <article class="module-card ${isDone ? 'module-done' : ''}">
          <div class="module-card-top">
            <span class="badge badge-step">ADIM ${m.step} · ${escapeHtml(m.category)}</span>
            <button class="btn-complete ${isDone ? 'done' : ''}" data-toggle-module="${escapeHtml(m.id)}">
              ${isDone ? '✓ Öğrenildi' : 'Tamamlandı İşaretle'}
            </button>
          </div>
          <h3>${escapeHtml(m.title)}</h3>
          <div class="mental-model-box">
            <strong>🧠 Zihinsel Model:</strong> ${escapeHtml(m.mentalModel)}
          </div>
          <p class="module-summary">${escapeHtml(m.summary)}</p>
          <div class="formula-box">
            <code>${escapeHtml(m.keyFormula)}</code>
          </div>
          <div class="example-box">
            <strong>💡 Gerçek Dünya Örneği:</strong> ${escapeHtml(m.realWorldExample)}
          </div>
          <div class="action-box">
            <strong>🎯 Kendime Ödev Sorusu:</strong> ${escapeHtml(m.actionItem)}
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-toggle-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modId = btn.getAttribute('data-toggle-module');
      const current = loadJson(STORAGE_COMPLETED_MODULES, []);
      const next = current.includes(modId)
        ? current.filter((id) => id !== modId)
        : [...current, modId];
      saveJson(STORAGE_COMPLETED_MODULES, next);
      logTelemetryEvent('telemetry_logs', 'module_toggled', { moduleId: modId });
      renderCurriculum();
    });
  });
}

function renderMonetizationPlaybook() {
  const container = document.getElementById('monetization-cards-container');
  if (!container) return;

  const playbook = getMonetizationPlaybook();

  container.innerHTML = playbook
    .map(
      (item) => `
    <article class="module-card">
      <div class="module-card-top">
        <span class="badge badge-step">${escapeHtml(item.title)}</span>
        <span class="badge badge-difficulty">${escapeHtml(item.subtitle)}</span>
      </div>
      <p style="font-size:0.92rem; color:var(--text);">${escapeHtml(item.description)}</p>

      <div class="mental-model-box" style="border-left-color: var(--teal);">
        <strong>🎯 Hedef Projelerin:</strong>
        <ul style="margin-top:0.4rem; padding-left:1.2rem; font-size:0.85rem; color:var(--text);">
          ${item.targetProjects.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>

      <div class="action-box">
        <strong>📋 Adım Adım Satış Eylem Planı:</strong>
        <ol style="margin-top:0.4rem; padding-left:1.2rem; font-size:0.86rem; color:var(--text); display:flex; flex-direction:column; gap:0.4rem;">
          ${item.stepByStep.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
      </div>

      <div class="example-box">
        <strong>💬 Hazır Mesaj Şablonu (${escapeHtml(item.sampleTemplate.channel)}):</strong>
        <div style="margin-top:0.35rem; font-size:0.82rem; color:var(--teal); font-weight:600;">
          ${escapeHtml(item.sampleTemplate.subject)}
        </div>
        <p style="margin-top:0.35rem; font-size:0.85rem; background:rgba(0,0,0,0.25); padding:0.6rem; border-radius:6px; line-height:1.5;">
          ${escapeHtml(item.sampleTemplate.body)}
        </p>
      </div>
    </article>
  `
    )
    .join('');
}

function initFunnelSimulator() {
  const ids = [
    'sim-spend',
    'sim-cpc',
    'sim-lpcvr',
    'sim-act',
    'sim-paid',
    'sim-arpu',
    'sim-churn'
  ];

  const updateSimulator = () => {
    const monthlyAdSpend = Number(document.getElementById('sim-spend')?.value || 1500);
    const cpc = Number(document.getElementById('sim-cpc')?.value || 0.75);
    const landingPageCvr = Number(document.getElementById('sim-lpcvr')?.value || 12);
    const activationRate = Number(document.getElementById('sim-act')?.value || 45);
    const paidConversionRate = Number(document.getElementById('sim-paid')?.value || 8);
    const monthlyArpu = Number(document.getElementById('sim-arpu')?.value || 29);
    const monthlyChurnRate = Number(document.getElementById('sim-churn')?.value || 5);

    document.getElementById('val-spend').textContent = `$${monthlyAdSpend}`;
    document.getElementById('val-cpc').textContent = `$${cpc.toFixed(2)}`;
    document.getElementById('val-lpcvr').textContent = `%${landingPageCvr}`;
    document.getElementById('val-act').textContent = `%${activationRate}`;
    document.getElementById('val-paid').textContent = `%${paidConversionRate}`;
    document.getElementById('val-arpu').textContent = `$${monthlyArpu}`;
    document.getElementById('val-churn').textContent = `%${monthlyChurnRate}`;

    const res = calculateUnitEconomics({
      monthlyAdSpend,
      cpc,
      landingPageCvr,
      activationRate,
      paidConversionRate,
      monthlyArpu,
      monthlyChurnRate
    });

    document.getElementById('out-visitors').textContent = res.visitors.toLocaleString('tr-TR');
    document.getElementById('out-signups').textContent = res.signups.toLocaleString('tr-TR');
    document.getElementById('out-activated').textContent = res.activatedUsers.toLocaleString('tr-TR');
    document.getElementById('out-customers').textContent = res.payingCustomers.toLocaleString('tr-TR');

    document.getElementById('out-cac').textContent = `$${res.cac}`;
    document.getElementById('out-ltv').textContent = `$${res.ltv}`;
    document.getElementById('out-ratio').textContent = `${res.ltvToCacRatio}x`;
    document.getElementById('out-payback').textContent = `${res.paybackMonths} Ay`;
    document.getElementById('out-mrr').textContent = `$${res.firstMonthRevenue}`;
    document.getElementById('out-ltvroas').textContent = `${res.lifetimeRoas}x`;

    const diagBox = document.getElementById('sim-diagnosis');
    if (diagBox) {
      diagBox.className = `diagnosis-banner status-${res.healthStatus}`;
      diagBox.innerHTML = `<strong>🔍 Büyüme Mühendisliği Teşhisi:</strong> ${escapeHtml(res.bottleneck)}`;
    }
  };

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateSimulator);
    }
  });

  const viralIds = ['viral-users', 'viral-invites', 'viral-conv', 'viral-cycles'];
  const updateViral = () => {
    const initialUsers = Number(document.getElementById('viral-users')?.value || 500);
    const invitesPerUser = Number(document.getElementById('viral-invites')?.value || 3);
    const inviteConversionRate = Number(document.getElementById('viral-conv')?.value || 25);
    const cycles = Number(document.getElementById('viral-cycles')?.value || 5);

    document.getElementById('val-v-users').textContent = initialUsers;
    document.getElementById('val-v-invites').textContent = invitesPerUser;
    document.getElementById('val-v-conv').textContent = `%${inviteConversionRate}`;
    document.getElementById('val-v-cycles').textContent = `${cycles} Döngü`;

    const vRes = calculateViralGrowth({
      initialUsers,
      invitesPerUser,
      inviteConversionRate,
      cycles
    });

    document.getElementById('out-kfactor').textContent = vRes.kFactor;
    document.getElementById('out-vtotal').textContent = vRes.totalUsers.toLocaleString('tr-TR');
    document.getElementById('out-vorganic').textContent = `+${vRes.organicAddedUsers.toLocaleString('tr-TR')}`;
    document.getElementById('out-vstatus').textContent = vRes.isViral
      ? '🔥 Üstel Viral Büyüme (K >= 1)'
      : '🌱 Destekleyici Kulaktan Kulağa (K < 1)';
  };

  viralIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateViral);
    }
  });

  updateSimulator();
  updateViral();
}

function initCopywritingWorkshop() {
  const headlineEl = document.getElementById('copy-headline');
  const subEl = document.getElementById('copy-sub');
  const proofEl = document.getElementById('copy-proof');
  const ctaEl = document.getElementById('copy-cta');

  const evaluateCurrent = () => {
    const res = evaluateCopywriting({
      headline: headlineEl?.value || '',
      subheadline: subEl?.value || '',
      socialProof: proofEl?.value || '',
      ctaText: ctaEl?.value || ''
    });

    document.getElementById('copy-score').textContent = `${res.totalScore} / 100`;
    document.getElementById('copy-grade').textContent = `Harf Notu: ${res.grade}`;
    document.getElementById('copy-b-clarity').textContent = `${res.breakdown.clarity}/30`;
    document.getElementById('copy-b-spec').textContent = `${res.breakdown.specificity}/25`;
    document.getElementById('copy-b-urg').textContent = `${res.breakdown.urgency}/20`;
    document.getElementById('copy-b-cta').textContent = `${res.breakdown.ctaStrength}/25`;

    const fbList = document.getElementById('copy-feedback-list');
    if (fbList) {
      fbList.innerHTML = res.feedback.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    }
  };

  [headlineEl, subEl, proofEl, ctaEl].forEach((el) => {
    if (el) {
      el.addEventListener('input', evaluateCurrent);
    }
  });

  document.querySelectorAll('[data-copy-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-copy-preset');
      const preset = COPY_PRESETS[key];
      if (!preset) return;
      headlineEl.value = preset.headline;
      subEl.value = preset.subheadline;
      proofEl.value = preset.socialProof;
      ctaEl.value = preset.ctaText;
      evaluateCurrent();
    });
  });

  evaluateCurrent();
}

function renderHomework() {
  const challenges = getHomeworkChallenges();
  const state = loadJson(STORAGE_HOMEWORK_STATE, {});
  const container = document.getElementById('homework-container');
  if (!container) return;

  container.innerHTML = challenges
    .map((hw) => {
      const hwState = state[hw.id] || { checks: {}, notes: '', showSample: false };
      const completedChecks = hw.checklist.filter((_, idx) => hwState.checks[idx]).length;
      const isAllDone = completedChecks === hw.checklist.length;

      return `
        <article class="homework-card ${isAllDone ? 'hw-complete' : ''}">
          <div class="hw-header">
            <span class="badge badge-difficulty">${escapeHtml(hw.difficulty)}</span>
            <span class="hw-progress-pill">${completedChecks}/${hw.checklist.length} Adım Tamam</span>
          </div>
          <h3>${escapeHtml(hw.title)}</h3>
          <p class="hw-scenario"><strong>📌 Senaryo:</strong> ${escapeHtml(hw.scenario)}</p>

          <div class="hw-checklist">
            ${hw.checklist
              .map(
                (item, idx) => `
              <label class="check-row">
                <input type="checkbox" data-hw-check="${escapeHtml(hw.id)}" data-check-idx="${idx}" ${
                  hwState.checks[idx] ? 'checked' : ''
                } />
                <span>${escapeHtml(item)}</span>
              </label>
            `
              )
              .join('')}
          </div>

          <div class="hw-notes-area">
            <label>✍️ Kendi Çözümüm / Karalama Defterim (Otomatik Kaydedilir):</label>
            <textarea rows="3" data-hw-notes="${escapeHtml(hw.id)}" placeholder="Bu ödev için kendi başlığını, hesabını veya stratejini buraya yaz...">${escapeHtml(
        hwState.notes || ''
      )}</textarea>
          </div>

          <div class="hw-footer">
            <span class="hw-hint">💡 <strong>İpucu:</strong> ${escapeHtml(hw.hint)}</span>
            <button class="btn-secondary" data-hw-sample="${escapeHtml(hw.id)}">
              ${hwState.showSample ? 'Örnek Çözümü Gizle' : '👁️ Örnek Çözümü Gör'}
            </button>
          </div>

          ${
            hwState.showSample
              ? `<div class="sample-solution-box"><strong>✅ Referans Çözüm:</strong> ${escapeHtml(
                  hw.sampleSolution
                )}</div>`
              : ''
          }
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-hw-check]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const hwId = checkbox.getAttribute('data-hw-check');
      const idx = checkbox.getAttribute('data-check-idx');
      const current = loadJson(STORAGE_HOMEWORK_STATE, {});
      if (!current[hwId]) current[hwId] = { checks: {}, notes: '', showSample: false };
      current[hwId].checks[idx] = checkbox.checked;
      saveJson(STORAGE_HOMEWORK_STATE, current);
      renderHomework();
    });
  });

  container.querySelectorAll('[data-hw-notes]').forEach((textarea) => {
    textarea.addEventListener('input', () => {
      const hwId = textarea.getAttribute('data-hw-notes');
      const current = loadJson(STORAGE_HOMEWORK_STATE, {});
      if (!current[hwId]) current[hwId] = { checks: {}, notes: '', showSample: false };
      current[hwId].notes = textarea.value;
      saveJson(STORAGE_HOMEWORK_STATE, current);
    });
  });

  container.querySelectorAll('[data-hw-sample]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hwId = btn.getAttribute('data-hw-sample');
      const current = loadJson(STORAGE_HOMEWORK_STATE, {});
      if (!current[hwId]) current[hwId] = { checks: {}, notes: '', showSample: false };
      current[hwId].showSample = !current[hwId].showSample;
      saveJson(STORAGE_HOMEWORK_STATE, current);
      renderHomework();
    });
  });
}

function initQuiz() {
  const questions = getQuizQuestions();
  const container = document.getElementById('quiz-questions-container');
  const submitBtn = document.getElementById('quiz-submit-btn');
  const resultBox = document.getElementById('quiz-result-box');
  if (!container) return;

  container.innerHTML = questions
    .map(
      (q, qIdx) => `
      <div class="quiz-card" data-question-card="${escapeHtml(q.id)}">
        <h4>${qIdx + 1}. ${escapeHtml(q.question)}</h4>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, optIdx) => `
            <label class="quiz-opt-label">
              <input type="radio" name="quiz_${escapeHtml(q.id)}" value="${optIdx}" />
              <span>${escapeHtml(opt)}</span>
            </label>
          `
            )
            .join('')}
        </div>
        <div class="quiz-explanation hidden" id="exp-${escapeHtml(q.id)}"></div>
      </div>
    `
    )
    .join('');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const answers = {};
      questions.forEach((q) => {
        const selected = document.querySelector(`input[name="quiz_${q.id}"]:checked`);
        if (selected) {
          answers[q.id] = Number(selected.value);
        }
      });

      const evaluation = evaluateQuizSubmission(answers);
      evaluation.results.forEach((r) => {
        const expEl = document.getElementById(`exp-${r.id}`);
        if (expEl) {
          expEl.classList.remove('hidden');
          expEl.className = `quiz-explanation ${r.isCorrect ? 'exp-ok' : 'exp-err'}`;
          expEl.innerHTML = `${r.isCorrect ? '✅ Doğru!' : '❌ Yanlış.'} ${escapeHtml(r.explanation)}`;
        }
      });

      if (resultBox) {
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `
          <h3>Sınav Sonucu: %${evaluation.scorePercent} (${evaluation.correctCount}/${evaluation.totalQuestions})</h3>
          <p>${
            evaluation.passed
              ? '🏆 Tebrikler! Growth & Marketing Mühendisliği temellerini başarıyla tamamladın.'
              : '📚 Bazı metrikleri tekrar gözden geçirip simülatörde pratik yapabilirsin.'
          }</p>
        `;
      }

      logTelemetryEvent('telemetry_logs', 'quiz_submitted', {
        scorePercent: evaluation.scorePercent,
        passed: evaluation.passed
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderCurriculum();
  renderMonetizationPlaybook();
  initFunnelSimulator();
  initCopywritingWorkshop();
  renderHomework();
  initQuiz();
  logTelemetryEvent('visitor_logs', 'page_loaded', { path: window.location.pathname });
});
