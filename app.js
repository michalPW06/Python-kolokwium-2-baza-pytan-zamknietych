(() => {
  'use strict';

  const PARTS_ORDER = [
    'IV.1', 'IV.2', 'IV.3',
    'V.1', 'V.2', 'V.3', 'V.4',
    'III.1', 'III.2', 'III.3', 'III.4', 'III.5',
    'III.6', 'III.7', 'III.8', 'III.9', 'III.10'
  ];

  const KOL2_PARTS = new Set(['IV.1', 'IV.2', 'IV.3', 'V.1', 'V.2', 'V.3', 'V.4']);

  // ==================== STATE ====================
  const state = {
    mode: 'study', // 'study' | 'exam'
    selectedParts: new Set(KOL2_PARTS),
    shuffleQuestions: true,
    shuffleOptions: true,
    examCount: '20',
    examTimerMinutes: 15,

    // Active session
    sessionQuestions: [], // [{ ...q, shuffledOptions: [{text, isCorrect}], userSelected: null | number }]
    currentIndex: 0,
    startedAt: null,
    finishedAt: null,
    timerInterval: null,
    remainingSeconds: 0,
    reviewFilter: 'all'
  };

  // ==================== DOM REFS ====================
  const el = {
    brandHome: document.getElementById('brandHome'),
    totalDbCount: document.getElementById('totalDbCount'),
    backToSetupBtn: document.getElementById('backToSetupBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIcon: document.getElementById('themeIcon'),

    setupView: document.getElementById('setupView'),
    quizView: document.getElementById('quizView'),
    resultsView: document.getElementById('resultsView'),

    modeCards: document.querySelectorAll('.mode-card'),
    presetBtns: document.querySelectorAll('.preset-btn'),
    selectedCountBadge: document.getElementById('selectedCountBadge'),
    mod3Chips: document.getElementById('mod3Chips'),
    mod4Chips: document.getElementById('mod4Chips'),
    mod5Chips: document.getElementById('mod5Chips'),
    shuffleQuestionsToggle: document.getElementById('shuffleQuestionsToggle'),
    shuffleOptionsToggle: document.getElementById('shuffleOptionsToggle'),
    examSettingsBox: document.getElementById('examSettingsBox'),
    examCountSelect: document.getElementById('examCountSelect'),
    examTimerSelect: document.getElementById('examTimerSelect'),
    startQuizBtn: document.getElementById('startQuizBtn'),

    quizProgressLabel: document.getElementById('quizProgressLabel'),
    quizPartBadge: document.getElementById('quizPartBadge'),
    studyScoreBadge: document.getElementById('studyScoreBadge'),
    examTimerBadge: document.getElementById('examTimerBadge'),
    progressBarFill: document.getElementById('progressBarFill'),
    questionText: document.getElementById('questionText'),
    questionCodeWrap: document.getElementById('questionCodeWrap'),
    optionsContainer: document.getElementById('optionsContainer'),
    studyFeedback: document.getElementById('studyFeedback'),
    prevQuestionBtn: document.getElementById('prevQuestionBtn'),
    nextQuestionBtn: document.getElementById('nextQuestionBtn'),
    finishQuizBtn: document.getElementById('finishQuizBtn'),
    examNavigator: document.getElementById('examNavigator'),
    answeredCountLabel: document.getElementById('answeredCountLabel'),
    navigatorGrid: document.getElementById('navigatorGrid'),

    scoreCircle: document.getElementById('scoreCircle'),
    scorePercentText: document.getElementById('scorePercentText'),
    resultsHeading: document.getElementById('resultsHeading'),
    resultsSubtitle: document.getElementById('resultsSubtitle'),
    statCorrect: document.getElementById('statCorrect'),
    statWrong: document.getElementById('statWrong'),
    statSkipped: document.getElementById('statSkipped'),
    statTime: document.getElementById('statTime'),
    retryWrongBtn: document.getElementById('retryWrongBtn'),
    restartSameBtn: document.getElementById('restartSameBtn'),
    backSetupFromResultsBtn: document.getElementById('backSetupFromResultsBtn'),
    reviewFilterTabs: document.querySelectorAll('.filter-tab'),
    reviewList: document.getElementById('reviewList')
  };

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInlineCode(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function highlightPython(code) {
    const escaped = escapeHtml(code);
    const tokenRegex = /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|class|return|yield|if|elif|else|for|while|in|not|and|or|pass|break|continue|match|case|as|global|nonlocal|lambda|None|True|False|self|try|except|finally|raise|assert|with|from|import)\b|\b(?:print|len|range|zip|enumerate|iter|next|dir|type|int|float|str|list|dict|tuple|set|super|property|hasattr|getattr|issubclass|staticmethod|classmethod|object|Exception|BaseException|ValueError|TypeError|AssertionError|IndexError|help)\b|\b\d+(?:\.\d+)?\b)/g;

    return escaped.replace(tokenRegex, (match) => {
      if (match.startsWith('#')) return `<span class="tok-cm">${match}</span>`;
      if (match.startsWith('"') || match.startsWith("'")) return `<span class="tok-str">${match}</span>`;
      if (/^\d/.test(match)) return `<span class="tok-num">${match}</span>`;
      if (/^(def|class|return|yield|if|elif|else|for|while|in|not|and|or|pass|break|continue|match|case|as|global|nonlocal|lambda|None|True|False|self|try|except|finally|raise|assert|with|from|import)$/.test(match)) {
        return `<span class="tok-kw">${match}</span>`;
      }
      return `<span class="tok-bi">${match}</span>`;
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem('py3_quiz_theme') || 'dark';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    el.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('py3_quiz_theme', theme);
  }

  // ==================== SETUP VIEW ====================
  function buildPartChips() {
    const counts = {};
    const titles = {};
    for (const q of QUESTIONS_DB) {
      counts[q.part] = (counts[q.part] || 0) + 1;
      titles[q.part] = q.partTitle;
    }

    el.mod3Chips.innerHTML = '';
    el.mod4Chips.innerHTML = '';
    el.mod5Chips.innerHTML = '';

    for (const part of PARTS_ORDER) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-chip';
      btn.dataset.part = part;
      btn.innerHTML = `
        <span class="part-chip-left">
          <span class="part-chip-code">Część ${part}</span>
          <span class="part-chip-title">${escapeHtml(titles[part] || '')}</span>
        </span>
        <span class="part-chip-count">${counts[part] || 0}</span>
      `;
      btn.addEventListener('click', () => {
        if (state.selectedParts.has(part)) {
          state.selectedParts.delete(part);
        } else {
          state.selectedParts.add(part);
        }
        syncSetupUI();
      });

      if (part.startsWith('III.')) {
        el.mod3Chips.appendChild(btn);
      } else if (part.startsWith('IV.')) {
        el.mod4Chips.appendChild(btn);
      } else {
        el.mod5Chips.appendChild(btn);
      }
    }
  }

  function getFilteredPool() {
    return QUESTIONS_DB.filter((q) => state.selectedParts.has(q.part));
  }

  function syncSetupUI() {
    el.modeCards.forEach((card) => {
      card.classList.toggle('active', card.dataset.mode === state.mode);
    });

    el.examSettingsBox.classList.toggle('hidden', state.mode !== 'exam');

    document.querySelectorAll('.part-chip').forEach((chip) => {
      chip.classList.toggle('selected', state.selectedParts.has(chip.dataset.part));
    });

    const poolSize = getFilteredPool().length;
    el.selectedCountBadge.textContent = `Wybrano: ${poolSize} pytań`;

    let sessionSize = poolSize;
    if (state.mode === 'exam' && state.examCount !== 'all') {
      sessionSize = Math.min(poolSize, parseInt(state.examCount, 10));
    }

    el.startQuizBtn.disabled = poolSize === 0;
    if (poolSize === 0) {
      el.startQuizBtn.textContent = 'Wybierz co najmniej jedną część materiału';
    } else if (state.mode === 'study') {
      el.startQuizBtn.textContent = `Rozpocznij naukę (${sessionSize} pytań)`;
    } else {
      el.startQuizBtn.textContent = `Rozpocznij egzamin (${sessionSize} pytań)`;
    }
  }

  function applyPreset(preset) {
    state.selectedParts.clear();
    if (preset === 'kol2') {
      KOL2_PARTS.forEach((p) => state.selectedParts.add(p));
    } else if (preset === 'all') {
      PARTS_ORDER.forEach((p) => state.selectedParts.add(p));
    } else if (preset === 'mod3') {
      PARTS_ORDER.filter((p) => p.startsWith('III.')).forEach((p) => state.selectedParts.add(p));
    } else if (preset === 'mod4') {
      PARTS_ORDER.filter((p) => p.startsWith('IV.')).forEach((p) => state.selectedParts.add(p));
    } else if (preset === 'mod5') {
      PARTS_ORDER.filter((p) => p.startsWith('V.')).forEach((p) => state.selectedParts.add(p));
    }
    syncSetupUI();
  }

  // ==================== SESSION LIFECYCLE ====================
  function showView(name) {
    el.setupView.classList.toggle('hidden', name !== 'setup');
    el.quizView.classList.toggle('hidden', name !== 'quiz');
    el.resultsView.classList.toggle('hidden', name !== 'results');
    el.backToSetupBtn.classList.toggle('hidden', name === 'setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function prepareQuestions(rawPool, maxCount) {
    let pool = state.shuffleQuestions ? shuffleArray(rawPool) : rawPool.slice();
    if (maxCount && maxCount < pool.length) {
      pool = pool.slice(0, maxCount);
    }

    return pool.map((q) => {
      const tagged = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex
      }));
      const finalOptions = state.shuffleOptions ? shuffleArray(tagged) : tagged;
      return {
        ...q,
        shuffledOptions: finalOptions,
        userSelected: null
      };
    });
  }

  function startSession(customPool = null, overrideMode = null) {
    clearTimer();

    if (overrideMode) {
      state.mode = overrideMode;
    }

    const basePool = customPool || getFilteredPool();
    if (!basePool.length) return;

    let maxCount = null;
    if (!customPool && state.mode === 'exam' && state.examCount !== 'all') {
      maxCount = parseInt(state.examCount, 10);
    }

    state.sessionQuestions = prepareQuestions(basePool, maxCount);
    state.currentIndex = 0;
    state.startedAt = Date.now();
    state.finishedAt = null;

    // Mode-specific UI setup
    const isExam = state.mode === 'exam';
    el.studyScoreBadge.classList.toggle('hidden', isExam);
    el.examNavigator.classList.toggle('hidden', !isExam);
    el.finishQuizBtn.classList.toggle('hidden', !isExam);

    if (isExam && state.examTimerMinutes > 0) {
      state.remainingSeconds = state.examTimerMinutes * 60;
      el.examTimerBadge.classList.remove('hidden', 'timer-warn', 'timer-danger');
      updateTimerDisplay();
      state.timerInterval = setInterval(() => {
        state.remainingSeconds--;
        updateTimerDisplay();
        if (state.remainingSeconds <= 0) {
          clearTimer();
          finishSession(true);
        }
      }, 1000);
    } else {
      el.examTimerBadge.classList.add('hidden');
    }

    showView('quiz');
    renderCurrentQuestion();
  }

  function updateTimerDisplay() {
    el.examTimerBadge.textContent = `⏱ ${formatDuration(state.remainingSeconds)}`;
    el.examTimerBadge.classList.remove('timer-warn', 'timer-danger');
    if (state.remainingSeconds <= 60) {
      el.examTimerBadge.classList.add('timer-danger');
    } else if (state.remainingSeconds <= 180) {
      el.examTimerBadge.classList.add('timer-warn');
    }
  }

  // ==================== QUIZ RENDERING ====================
  function renderCurrentQuestion() {
    const total = state.sessionQuestions.length;
    const item = state.sessionQuestions[state.currentIndex];
    const isStudy = state.mode === 'study';

    el.quizProgressLabel.textContent = `Pytanie ${state.currentIndex + 1} / ${total}`;
    el.quizPartBadge.textContent = `Część ${item.part} · ${item.partTitle}`;
    el.progressBarFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    if (isStudy) {
      const answered = state.sessionQuestions.filter((q) => q.userSelected !== null);
      const correct = answered.filter((q) => q.shuffledOptions[q.userSelected].isCorrect).length;
      el.studyScoreBadge.textContent = `Poprawne: ${correct} / ${answered.length}`;
    }

    el.questionText.innerHTML = formatInlineCode(item.question);

    if (item.code && item.code.trim()) {
      el.questionCodeWrap.classList.remove('hidden');
      el.questionCodeWrap.innerHTML = `<pre class="code-block"><code>${highlightPython(item.code)}</code></pre>`;
    } else {
      el.questionCodeWrap.classList.add('hidden');
      el.questionCodeWrap.innerHTML = '';
    }

    // Options
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const locked = isStudy && item.userSelected !== null;
    el.optionsContainer.innerHTML = '';

    item.shuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.disabled = locked;

      if (locked) {
        if (opt.isCorrect) {
          btn.classList.add('correct');
        } else if (idx === item.userSelected) {
          btn.classList.add('wrong');
        }
      } else if (idx === item.userSelected) {
        btn.classList.add('selected');
      }

      const contentHtml = item.isCodeOptions
        ? `<pre class="code-block"><code>${highlightPython(opt.text)}</code></pre>`
        : formatInlineCode(opt.text);

      btn.innerHTML = `
        <span class="option-letter">${letters[idx] || idx + 1}</span>
        <span class="option-content">${contentHtml}</span>
      `;

      btn.addEventListener('click', () => selectOption(idx));
      el.optionsContainer.appendChild(btn);
    });

    // Study feedback
    if (isStudy && item.userSelected !== null) {
      const chosen = item.shuffledOptions[item.userSelected];
      const correctOpt = item.shuffledOptions.find((o) => o.isCorrect);
      el.studyFeedback.classList.remove('hidden', 'feedback-correct', 'feedback-wrong');
      el.studyFeedback.classList.add(chosen.isCorrect ? 'feedback-correct' : 'feedback-wrong');

      let html = chosen.isCorrect
        ? `<div class="feedback-title">✓ Poprawna odpowiedź!</div>`
        : `<div class="feedback-title">✗ Błędna odpowiedź</div>`;

      if (!chosen.isCorrect && !item.isCodeOptions) {
        html += `<div>Poprawna: <strong>${formatInlineCode(correctOpt.text)}</strong></div>`;
      }
      if (item.explanation) {
        html += `<div style="margin-top:6px;">${formatInlineCode(item.explanation)}</div>`;
      }
      el.studyFeedback.innerHTML = html;
    } else {
      el.studyFeedback.classList.add('hidden');
    }

    // Nav buttons
    el.prevQuestionBtn.disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;
    if (isLast) {
      el.nextQuestionBtn.textContent = isStudy ? 'Podsumowanie →' : 'Zakończ i sprawdź →';
    } else {
      el.nextQuestionBtn.textContent = 'Następne →';
    }

    if (!isStudy) {
      renderExamNavigator();
    }
  }

  function renderExamNavigator() {
    const total = state.sessionQuestions.length;
    const answeredCount = state.sessionQuestions.filter((q) => q.userSelected !== null).length;
    el.answeredCountLabel.textContent = `Odpowiedziano: ${answeredCount} / ${total}`;

    el.navigatorGrid.innerHTML = '';
    state.sessionQuestions.forEach((q, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'nav-dot';
      if (q.userSelected !== null) dot.classList.add('answered');
      if (idx === state.currentIndex) dot.classList.add('current');
      dot.textContent = idx + 1;
      dot.addEventListener('click', () => {
        state.currentIndex = idx;
        renderCurrentQuestion();
      });
      el.navigatorGrid.appendChild(dot);
    });
  }

  function selectOption(idx) {
    const item = state.sessionQuestions[state.currentIndex];
    if (state.mode === 'study' && item.userSelected !== null) return;
    item.userSelected = idx;
    renderCurrentQuestion();
  }

  function goNext() {
    if (state.currentIndex < state.sessionQuestions.length - 1) {
      state.currentIndex++;
      renderCurrentQuestion();
    } else {
      finishSession(false);
    }
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderCurrentQuestion();
    }
  }

  // ==================== RESULTS VIEW ====================
  function finishSession(timeExpired = false) {
    clearTimer();
    state.finishedAt = Date.now();

    const total = state.sessionQuestions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    state.sessionQuestions.forEach((q) => {
      if (q.userSelected === null) {
        skipped++;
      } else if (q.shuffledOptions[q.userSelected].isCorrect) {
        correct++;
      } else {
        wrong++;
      }
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;
    const elapsedSeconds = (state.finishedAt - state.startedAt) / 1000;
    const passed = pct >= 60;

    el.scorePercentText.textContent = `${pct}%`;
    el.scoreCircle.classList.remove('passed', 'failed');
    el.scoreCircle.classList.add(passed ? 'passed' : 'failed');

    if (timeExpired) {
      el.resultsHeading.textContent = 'Czas minął — wynik egzaminu';
    } else if (passed) {
      el.resultsHeading.textContent = pct >= 90 ? 'Świetny wynik! 🎉' : 'Zaliczone! ✅';
    } else {
      el.resultsHeading.textContent = 'Warto jeszcze powtórzyć 📚';
    }

    el.resultsSubtitle.textContent = `Próg zaliczeniowy przedmiotu to 60% · Uzyskano ${correct} z ${total} pkt.`;
    el.statCorrect.textContent = correct;
    el.statWrong.textContent = wrong;
    el.statSkipped.textContent = skipped;
    el.statTime.textContent = formatDuration(elapsedSeconds);

    const missedCount = wrong + skipped;
    if (missedCount > 0) {
      el.retryWrongBtn.classList.remove('hidden');
      el.retryWrongBtn.textContent = `🔁 Powtórz błędne i pominięte (${missedCount})`;
    } else {
      el.retryWrongBtn.classList.add('hidden');
    }

    state.reviewFilter = 'all';
    syncReviewFilterTabs();
    renderReviewList();
    showView('results');
  }

  function syncReviewFilterTabs() {
    el.reviewFilterTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.filter === state.reviewFilter);
    });
  }

  function renderReviewList() {
    el.reviewList.innerHTML = '';

    const items = state.sessionQuestions.map((q, idx) => ({ q, idx })).filter(({ q }) => {
      const isCorrect = q.userSelected !== null && q.shuffledOptions[q.userSelected].isCorrect;
      if (state.reviewFilter === 'correct') return isCorrect;
      if (state.reviewFilter === 'wrong') return !isCorrect;
      return true;
    });

    if (!items.length) {
      el.reviewList.innerHTML = `<p class="muted-text">Brak pytań w tej kategorii.</p>`;
      return;
    }

    items.forEach(({ q, idx }) => {
      const skipped = q.userSelected === null;
      const isCorrect = !skipped && q.shuffledOptions[q.userSelected].isCorrect;
      const correctOpt = q.shuffledOptions.find((o) => o.isCorrect);
      const userOpt = skipped ? null : q.shuffledOptions[q.userSelected];

      const card = document.createElement('div');
      card.className = `review-item ${skipped ? 'rev-skipped' : isCorrect ? 'rev-correct' : 'rev-wrong'}`;

      const statusLabel = skipped ? '⚪ Pominięte' : isCorrect ? '✅ Poprawna' : '❌ Błędna';

      const formatAns = (opt) =>
        q.isCodeOptions
          ? `<pre class="code-block" style="margin-top:6px;"><code>${highlightPython(opt.text)}</code></pre>`
          : formatInlineCode(opt.text);

      let body = `
        <div class="review-top">
          <span>#${idx + 1} · Część ${q.part} (${escapeHtml(q.partTitle)})</span>
          <strong>${statusLabel}</strong>
        </div>
        <div class="review-q">${formatInlineCode(q.question)}</div>
      `;

      if (q.code && q.code.trim()) {
        body += `<pre class="code-block"><code>${highlightPython(q.code)}</code></pre>`;
      }

      if (!skipped && !isCorrect) {
        body += `<div class="review-ans-line">Twoja odpowiedź: <span class="review-ans-wrong">${formatAns(userOpt)}</span></div>`;
      }

      body += `<div class="review-ans-line">Poprawna odpowiedź: <span class="review-ans-correct">${formatAns(correctOpt)}</span></div>`;

      if (q.explanation) {
        body += `<div class="muted-text">${formatInlineCode(q.explanation)}</div>`;
      }

      card.innerHTML = body;
      el.reviewList.appendChild(card);
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    el.themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    const goHome = () => {
      clearTimer();
      showView('setup');
      syncSetupUI();
    };

    el.brandHome.addEventListener('click', goHome);
    el.brandHome.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') goHome();
    });
    el.backToSetupBtn.addEventListener('click', goHome);
    el.backSetupFromResultsBtn.addEventListener('click', goHome);

    el.modeCards.forEach((card) => {
      card.addEventListener('click', () => {
        state.mode = card.dataset.mode;
        syncSetupUI();
      });
    });

    el.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });

    el.shuffleQuestionsToggle.addEventListener('change', (e) => {
      state.shuffleQuestions = e.target.checked;
    });

    el.shuffleOptionsToggle.addEventListener('change', (e) => {
      state.shuffleOptions = e.target.checked;
    });

    el.examCountSelect.addEventListener('change', (e) => {
      state.examCount = e.target.value;
      syncSetupUI();
    });

    el.examTimerSelect.addEventListener('change', (e) => {
      state.examTimerMinutes = parseInt(e.target.value, 10);
    });

    el.startQuizBtn.addEventListener('click', () => startSession());
    el.prevQuestionBtn.addEventListener('click', goPrev);
    el.nextQuestionBtn.addEventListener('click', goNext);
    el.finishQuizBtn.addEventListener('click', () => finishSession(false));

    el.restartSameBtn.addEventListener('click', () => startSession());

    el.retryWrongBtn.addEventListener('click', () => {
      const missed = state.sessionQuestions
        .filter((q) => q.userSelected === null || !q.shuffledOptions[q.userSelected].isCorrect)
        .map((q) => QUESTIONS_DB.find((orig) => orig.id === q.id))
        .filter(Boolean);
      if (missed.length) {
        startSession(missed, 'study');
      }
    });

    el.reviewFilterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.reviewFilter = tab.dataset.filter;
        syncReviewFilterTabs();
        renderReviewList();
      });
    });

    // Keyboard shortcuts during quiz
    document.addEventListener('keydown', (e) => {
      if (el.quizView.classList.contains('hidden')) return;
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key >= '1' && e.key <= '5') {
        const idx = parseInt(e.key, 10) - 1;
        const item = state.sessionQuestions[state.currentIndex];
        if (item && idx < item.shuffledOptions.length) {
          selectOption(idx);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    });
  }

  // ==================== INIT ====================
  initTheme();
  el.totalDbCount.textContent = QUESTIONS_DB.length;
  buildPartChips();
  bindEvents();
  syncSetupUI();
})();
