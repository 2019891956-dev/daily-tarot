(function () {
  const STORAGE_HISTORY = 'daily_tarot_history_v1';
  const STORAGE_API_KEY = 'daily_tarot_gemini_key_v1';
  const STORAGE_MODEL = 'daily_tarot_gemini_model_v1';

  const state = {
    step: 1,
    topicId: 'general',
    spreadId: 'time',
    question: '',
    shuffledDeck: [],
    drawn: [], // [{ card, reversed, position }]
    history: []
  };

  const $ = (id) => document.getElementById(id);

  // 初始化
  function init() {
    loadHistory();
    renderTopics();
    renderSpreads();
    bindEvents();
    loadApiSettingsUI();
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY);
      state.history = raw ? JSON.parse(raw) : [];
    } catch {
      state.history = [];
    }
    $('historyCount').textContent = state.history.length;
  }

  function saveHistoryRecord(record) {
    state.history.unshift(record);
    state.history = state.history.slice(0, 20);
    try {
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(state.history));
    } catch {
      // ignore quota error
    }
    $('historyCount').textContent = state.history.length;
  }

  function renderTopics() {
    const row = $('topicRow');
    row.innerHTML = '';
    window.TAROT_TOPICS.forEach((topic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-pill' + (topic.id === state.topicId ? ' active' : '');
      btn.textContent = topic.label;
      btn.addEventListener('click', () => {
        state.topicId = topic.id;
        $('questionInput').value = topic.prompt;
        renderTopics();
      });
      row.appendChild(btn);
    });
  }

  function renderSpreads() {
    const wrap = $('spreadSelector');
    wrap.innerHTML = '';
    Object.values(window.TAROT_SPREADS).forEach((spread) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spread-chip' + (spread.id === state.spreadId ? ' active' : '');
      btn.textContent = spread.shortName;
      btn.addEventListener('click', () => {
        state.spreadId = spread.id;
        renderSpreads();
      });
      wrap.appendChild(btn);
    });
  }

  function bindEvents() {
    $('brandHome').addEventListener('click', () => goStep(1));

    $('startDrawBtn').addEventListener('click', () => {
      const inputVal = $('questionInput').value.trim();
      const defaultTopic = window.TAROT_TOPICS.find((t) => t.id === state.topicId) || window.TAROT_TOPICS[0];
      state.question = inputVal || defaultTopic.prompt;
      prepareDrawStage();
      goStep(2);
    });

    $('shuffleBtn').addEventListener('click', () => {
      if (state.drawn.length > 0) {
        showToast('已开始抽牌，重新洗牌将重置本轮牌阵');
      }
      prepareDrawStage(true);
    });

    $('autoPickBtn').addEventListener('click', autoPickRemaining);

    $('backToStep1Btn').addEventListener('click', () => goStep(1));

    $('goReadingBtn').addEventListener('click', () => {
      openReadingView(true);
    });

    $('newReadingBtn').addEventListener('click', () => {
      $('aiOutput').classList.add('hidden');
      $('aiOutput').textContent = '';
      goStep(1);
    });

    $('copyReadingBtn').addEventListener('click', copyReadingText);

    // 历史记录弹窗
    $('historyBtn').addEventListener('click', () => {
      renderHistoryModal();
      $('historyModal').classList.remove('hidden');
    });

    $('clearHistoryBtn').addEventListener('click', () => {
      state.history = [];
      localStorage.removeItem(STORAGE_HISTORY);
      $('historyCount').textContent = '0';
      renderHistoryModal();
      showToast('已清空本地历史记录');
    });

    // AI 设置弹窗
    $('aiSettingsBtn').addEventListener('click', () => {
      loadApiSettingsUI();
      $('aiModal').classList.remove('hidden');
    });

    $('saveApiKeyBtn').addEventListener('click', () => {
      const key = $('apiKeyInput').value.trim();
      const model = $('modelSelect').value;
      if (key) {
        localStorage.setItem(STORAGE_API_KEY, key);
      } else {
        localStorage.removeItem(STORAGE_API_KEY);
      }
      localStorage.setItem(STORAGE_MODEL, model);
      $('aiModal').classList.add('hidden');
      showToast(key ? '已保存 Gemini API Key（仅存于本地浏览器）' : '已切换为纯离线解牌模式');
    });

    $('clearApiKeyBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_API_KEY);
      $('apiKeyInput').value = '';
      showToast('已清除 API Key');
    });

    $('triggerAiBtn').addEventListener('click', runGeminiDeepReading);

    // 通用关闭弹窗
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-close-modal');
        $(target).classList.add('hidden');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });
  }

  function loadApiSettingsUI() {
    $('apiKeyInput').value = localStorage.getItem(STORAGE_API_KEY) || '';
    $('modelSelect').value = localStorage.getItem(STORAGE_MODEL) || 'gemini-2.5-flash';
  }

  function goStep(stepNum) {
    state.step = stepNum;
    [1, 2, 3].forEach((n) => {
      $(`step${n}View`).classList.toggle('active', n === stepNum);
    });
    document.querySelectorAll('.step-item').forEach((el) => {
      const s = Number(el.getAttribute('data-step'));
      el.classList.toggle('active', s === stepNum);
      el.classList.toggle('done', s < stepNum);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 洗牌算法
  function shuffleCards(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // 构建牌面 HTML（用于抽牌槽与解读总览）
  function buildCardFaceHTML(card, reversed, flipped) {
    const svg = window.TAROT_SVGS[card.symbol] || window.TAROT_SVGS.star;
    const orientText = reversed ? '逆位 · Reversed' : '正位 · Upright';
    const orientClass = reversed ? 'reversed' : 'upright';
    return `
      <div class="tarot-card-3d ${flipped ? 'flipped' : ''}">
        <div class="card-face card-back">
          <div class="card-back-ornament">
            <svg viewBox="0 0 64 64" width="44" height="44">
              <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55"/>
              <polygon points="32,8 37,24 53,20 40,32 53,44 37,40 32,56 27,40 11,44 24,32 11,20 27,24" fill="none" stroke="currentColor" stroke-width="1.3"/>
              <circle cx="32" cy="32" r="3.5" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div class="card-face card-front ${reversed ? 'is-reversed' : ''}">
          <div class="card-front-inner">
            <div class="card-roman">${card.roman}</div>
            <div class="card-art">
              <svg viewBox="0 0 120 120" width="96" height="96">${svg}</svg>
            </div>
            <div class="card-name-group">
              <div class="card-name-cn">${card.name}</div>
              <div class="card-name-en">${card.en}</div>
              <span class="orient-badge ${orientClass}">${orientText}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function prepareDrawStage(animateShuffle = false) {
    const spread = window.TAROT_SPREADS[state.spreadId];
    state.shuffledDeck = shuffleCards(window.TAROT_DECK);
    state.drawn = [];

    $('activeQuestionDisplay').textContent = `问题：${state.question}`;
    $('drawInstruction').textContent = `默念你的问题，从牌阵中亲手抽取 ${spread.count} 张牌`;
    $('drawProgressText').textContent = `已抽取 0 / ${spread.count} 张`;
    $('revealBar').classList.add('hidden');
    $('deckStage').classList.remove('hidden');

    // 渲染卡槽
    const slotsGrid = $('slotsGrid');
    slotsGrid.innerHTML = '';
    spread.positions.forEach((pos, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'slot-wrap';
      wrap.innerHTML = `
        <div class="slot-box" id="slotBox_${idx}">
          <div class="slot-placeholder">点击下方牌堆<br/>抽取第 ${idx + 1} 张</div>
        </div>
        <div class="slot-title">${pos.label}</div>
        <div class="slot-desc">${pos.desc}</div>
      `;
      slotsGrid.appendChild(wrap);
    });

    // 渲染扇形 22 张牌
    const fan = $('deckFan');
    fan.innerHTML = '';
    const total = state.shuffledDeck.length;
    state.shuffledDeck.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fan-card' + (animateShuffle ? ' shuffling' : '');
      const mid = (total - 1) / 2;
      const deg = (idx - mid) * 1.45;
      const offsetY = Math.abs(idx - mid) * 1.3;
      btn.style.transform = `translateY(${offsetY}px) rotate(${deg}deg)`;
      btn.setAttribute('aria-label', `抽取第 ${idx + 1} 张未知塔罗牌`);
      btn.innerHTML = `
        <svg viewBox="0 0 64 64" width="28" height="28">
          <polygon points="32,10 36,26 52,22 40,32 52,42 36,38 32,54 28,38 12,42 24,32 12,22 28,26" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <circle cx="32" cy="32" r="3" fill="currentColor"/>
        </svg>
      `;
      btn.addEventListener('click', () => pickCard(idx, btn));
      fan.appendChild(btn);
    });
  }

  function pickCard(deckIndex, btnEl) {
    const spread = window.TAROT_SPREADS[state.spreadId];
    if (state.drawn.length >= spread.count) return;
    if (btnEl.classList.contains('picked')) return;

    btnEl.classList.add('picked');
    const card = state.shuffledDeck[deckIndex];
    // 约 35% 概率逆位，贴合真实占卜体验
    const reversed = Math.random() < 0.35;
    const slotIndex = state.drawn.length;
    const position = spread.positions[slotIndex];

    state.drawn.push({ card, reversed, position });

    const slotBox = $(`slotBox_${slotIndex}`);
    slotBox.innerHTML = buildCardFaceHTML(card, reversed, false);
    // 下一帧触发 3D 翻牌动画
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const inner = slotBox.querySelector('.tarot-card-3d');
        if (inner) inner.classList.add('flipped');
      });
    });

    $('drawProgressText').textContent = `已抽取 ${state.drawn.length} / ${spread.count} 张`;

    if (state.drawn.length === spread.count) {
      document.querySelectorAll('.fan-card').forEach((c) => c.classList.add('disabled'));
      $('drawInstruction').textContent = '牌阵已就绪，点击下方按钮进入专属解读视图';
      $('deckStage').classList.add('hidden');
      $('revealBar').classList.remove('hidden');
    }
  }

  function autoPickRemaining() {
    const spread = window.TAROT_SPREADS[state.spreadId];
    const remaining = spread.count - state.drawn.length;
    if (remaining <= 0) return;

    const available = Array.from(document.querySelectorAll('.fan-card:not(.picked)'));
    const picks = shuffleCards(available).slice(0, remaining);
    picks.forEach((btn, i) => {
      const idx = Array.from(btn.parentNode.children).indexOf(btn);
      setTimeout(() => pickCard(idx, btn), i * 260);
    });
  }

  // 根据问题推断领域（用于挑选最贴合的牌义）
  function detectDomain(question, topicId) {
    if (/爱|恋|感情|前任|桃花|结婚|分手|伴侣|喜欢|暧昧/.test(question)) return 'love';
    if (/工作|事业|跳槽|升职|创业|项目|面试|老板|赚钱|财运/.test(question)) return 'career';
    if (/选择|决定|要不要|去还是留|抉择|纠结|offer/.test(question)) return 'decision';
    if (topicId === 'love' || topicId === 'career' || topicId === 'decision') return topicId;
    return 'general';
  }

  function domainLabel(domain) {
    return {
      love: '感情关系视角',
      career: '事业发展视角',
      decision: '决策判断视角',
      general: '生活与当下视角'
    }[domain] || '生活与当下视角';
  }

  // 智能合成综合解读与行动建议
  function buildSynthesis(drawn, question, domain) {
    const reversedCount = drawn.filter((d) => d.reversed).length;
    const elements = drawn.map((d) => d.card.element);
    const elementCount = {};
    elements.forEach((e) => {
      elementCount[e] = (elementCount[e] || 0) + 1;
    });

    const paragraphs = [];

    if (drawn.length === 1) {
      const item = drawn[0];
      const info = item.reversed ? item.card.reversed : item.card.upright;
      paragraphs.push(
        `针对你的问题，今日核心牌是「${item.card.name}（${item.reversed ? '逆位' : '正位'}）」，对应「${item.card.archetype}」的能量。${info.meaning}`
      );
      const specific = domain === 'general' ? info.decision : info[domain];
      paragraphs.push(`落回到具体处境来看：${specific}`);
    } else {
      const [first, second, third] = drawn;
      const i1 = first.reversed ? first.card.reversed : first.card.upright;
      const i2 = second.reversed ? second.card.reversed : second.card.upright;
      const i3 = third.reversed ? third.card.reversed : third.card.upright;

      paragraphs.push(
        `整体牌阵呈现出从「${first.card.name}（${first.reversed ? '逆位' : '正位'}）」经由「${second.card.name}（${second.reversed ? '逆位' : '正位'}）」走向「${third.card.name}（${third.reversed ? '逆位' : '正位'}）」的能量脉络。`
      );
      paragraphs.push(
        `在【${first.position.label}】阶段，核心底色围绕「${i1.keywords.slice(0, 2).join('、')}」展开；走到【${second.position.label}】时，当下最需要正视的是「${i2.keywords.slice(0, 2).join('、')}」所带来的课题；而面向【${third.position.label}】，局势正朝向「${i3.keywords.slice(0, 2).join('、')}」的方向展开。`
      );

      if (reversedCount === 0) {
        paragraphs.push('三张牌全为正位，说明整体能量流动顺畅、外部条件与你的内在步调较为一致，适合顺势推进、主动把握。');
      } else if (reversedCount === drawn.length) {
        paragraphs.push('本轮出现较多逆位牌，这并非坏兆头，而是提醒你当前课题更多偏向“向内校准”——放慢外部硬推，先理顺心态、边界或前期遗留细节，局面自然会松动。');
      } else {
        paragraphs.push('牌阵中正逆位交织，意味着机会与小阻力并存：既有可借力的顺风处，也有需要刻意避开盲区或调整节奏的节点。');
      }
    }

    // 行动建议（3 条）
    const actions = drawn.map((item) => {
      const info = item.reversed ? item.card.reversed : item.card.upright;
      const advice = domain === 'general' ? info.decision : info[domain];
      return `【${item.position.label} · ${item.card.name}】${advice}`;
    });

    if (actions.length === 1) {
      const info = drawn[0].reversed ? drawn[0].card.reversed : drawn[0].card.upright;
      actions.push(`把今天的注意力聚焦在「${info.keywords[0]}」上，先完成一件 15 分钟内能落地的最小行动。`);
      actions.push('晚上睡前花 3 分钟复盘：今天哪个瞬间印证了这张牌给你的提醒？');
    }

    // 深度自省问题（取最后一张核心走向牌）
    const anchor = drawn[drawn.length - 1];
    const anchorInfo = anchor.reversed ? anchor.card.reversed : anchor.card.upright;

    return {
      paragraphs,
      actions,
      deepQuestion: anchorInfo.reflection,
      elementCount,
      reversedCount
    };
  }

  function openReadingView(shouldSave = true) {
    const spread = window.TAROT_SPREADS[state.spreadId];
    const domain = detectDomain(state.question, state.topicId);
    const synthesis = buildSynthesis(state.drawn, state.question, domain);

    $('readingMeta').textContent = `${spread.name} · ${domainLabel(domain)}`;
    $('readingQuestionTitle').textContent = `“${state.question}”`;

    // 顶部三张牌总览
    const cardsRow = $('readingCardsRow');
    cardsRow.innerHTML = '';
    state.drawn.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'reading-mini-card';
      div.innerHTML = `
        <div class="reading-mini-frame">${buildCardFaceHTML(item.card, item.reversed, true)}</div>
        <div class="slot-title">${item.position.label}</div>
      `;
      div.addEventListener('click', () => {
        const target = $(`detailItem_${idx}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      cardsRow.appendChild(div);
    });

    // 综合解读
    $('overallBody').innerHTML = synthesis.paragraphs.map((p) => `<p>${p}</p>`).join('');

    // 元素标签
    const elTags = $('elementTags');
    elTags.innerHTML = '';
    Object.entries(synthesis.elementCount).forEach(([el, count]) => {
      const span = document.createElement('span');
      span.className = 'meta-tag';
      span.textContent = `${el}元素 × ${count}`;
      elTags.appendChild(span);
    });
    const ratioTag = document.createElement('span');
    ratioTag.className = 'meta-tag';
    ratioTag.textContent = `正位 ${state.drawn.length - synthesis.reversedCount} · 逆位 ${synthesis.reversedCount}`;
    elTags.appendChild(ratioTag);

    // 行动建议与自省问题
    $('actionList').innerHTML = synthesis.actions.map((a) => `<li>${a}</li>`).join('');
    $('deepQuestionText').textContent = synthesis.deepQuestion;

    // 逐牌深度释义
    const detailList = $('detailCardsList');
    detailList.innerHTML = '';
    state.drawn.forEach((item, idx) => {
      const info = item.reversed ? item.card.reversed : item.card.upright;
      const domainText = domain === 'general' ? info.decision : info[domain];
      const article = document.createElement('article');
      article.className = 'detail-item';
      article.id = `detailItem_${idx}`;
      article.innerHTML = `
        <div class="detail-item-head">
          <div>
            <div class="detail-pos">${item.position.label} · ${item.position.desc}</div>
            <div class="detail-name">${item.card.roman}. ${item.card.name} · ${item.card.en}</div>
          </div>
          <span class="orient-badge ${item.reversed ? 'reversed' : 'upright'}">
            ${item.reversed ? '逆位 · Reversed' : '正位 · Upright'} · ${item.card.element}元素
          </span>
        </div>
        <div class="keyword-row">
          ${info.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}
        </div>
        <p class="detail-text"><strong>核心牌义：</strong>${info.meaning}</p>
        <div class="detail-domain"><strong>${domainLabel(domain)}：</strong>${domainText}</div>
      `;
      detailList.appendChild(article);
    });

    if (shouldSave) {
      saveHistoryRecord({
        id: Date.now(),
        time: new Date().toLocaleString('zh-CN', { hour12: false }),
        spreadId: state.spreadId,
        topicId: state.topicId,
        question: state.question,
        drawn: state.drawn.map((d) => ({
          cardId: d.card.id,
          reversed: d.reversed,
          position: d.position
        }))
      });
    }

    goStep(3);
  }

  function renderHistoryModal() {
    const list = $('historyList');
    if (!state.history.length) {
      list.innerHTML = '<p class="muted">暂无占卜记录，完成一次抽牌后会自动保存在本地。</p>';
      return;
    }
    list.innerHTML = '';
    state.history.forEach((rec) => {
      const spread = window.TAROT_SPREADS[rec.spreadId] || window.TAROT_SPREADS.time;
      const cardNames = rec.drawn
        .map((d) => {
          const c = window.TAROT_DECK.find((x) => x.id === d.cardId);
          return c ? `${c.name}(${d.reversed ? '逆' : '正'})` : '';
        })
        .join(' · ');

      const div = document.createElement('div');
      div.className = 'history-entry';
      div.innerHTML = `
        <div class="history-entry-q">${rec.question}</div>
        <div class="history-entry-meta">${rec.time} ｜ ${spread.shortName}</div>
        <div class="history-entry-meta" style="color: var(--gold-light); margin-top: 4px;">${cardNames}</div>
      `;
      div.addEventListener('click', () => {
        state.spreadId = rec.spreadId;
        state.topicId = rec.topicId || 'general';
        state.question = rec.question;
        state.drawn = rec.drawn
          .map((d) => ({
            card: window.TAROT_DECK.find((x) => x.id === d.cardId),
            reversed: d.reversed,
            position: d.position
          }))
          .filter((d) => d.card);
        $('historyModal').classList.add('hidden');
        openReadingView(false);
      });
      list.appendChild(div);
    });
  }

  function copyReadingText() {
    const spread = window.TAROT_SPREADS[state.spreadId];
    const lines = [
      `【Daily Tarot 塔罗解读】`,
      `牌阵：${spread.name}`,
      `问题：${state.question}`,
      ``,
      `抽到的牌：`
    ];
    state.drawn.forEach((d) => {
      const info = d.reversed ? d.card.reversed : d.card.upright;
      lines.push(`- ${d.position.label}：${d.card.name}（${d.reversed ? '逆位' : '正位'}）｜关键词：${info.keywords.join('、')}`);
    });
    lines.push('', '综合解读：', $('overallBody').innerText.trim());
    lines.push('', '今日自省提问：', $('deepQuestionText').textContent.trim());

    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('已复制完整塔罗解读到剪贴板'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('已复制完整塔罗解读到剪贴板');
    }
  }

  // 可选：纯前端直连 Gemini API 深度解牌（无需任何自建服务器）
  async function runGeminiDeepReading() {
    const apiKey = localStorage.getItem(STORAGE_API_KEY);
    if (!apiKey) {
      $('aiModal').classList.remove('hidden');
      showToast('请先填写你的 Gemini API Key');
      return;
    }

    const model = localStorage.getItem(STORAGE_MODEL) || 'gemini-2.5-flash';
    const spread = window.TAROT_SPREADS[state.spreadId];
    const cardsSummary = state.drawn
      .map((d, i) => `${i + 1}. 【${d.position.label}】${d.card.name}（${d.card.en}，${d.reversed ? '逆位' : '正位'}，${d.card.element}元素）`)
      .join('\n');

    const prompt = `你是一位温和、洞察力强且务实的塔罗解读师。请结合用户的问题与抽到的牌阵，输出一份结构清晰、温暖且具启发性的中文深度解读：

用户问题：${state.question}
使用牌阵：${spread.name}
抽到的牌：
${cardsSummary}

请按以下结构输出（简洁有力，400~600字）：
1. 整体能量与核心结论
2. 牌与牌之间的联动故事
3. 给当下最实用的 3 条行动建议
4. 一句温柔有力的结尾祝福`;

    const btn = $('triggerAiBtn');
    const out = $('aiOutput');
    btn.disabled = true;
    btn.textContent = '正在连接 Gemini 解牌...';
    out.classList.remove('hidden');
    out.textContent = '✦ 正在倾听牌面与问题的深层联系，请稍候...';

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `请求失败 (${res.status})`);
      }
      const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '未返回解读内容';
      out.textContent = text;
    } catch (err) {
      out.textContent = `调用失败：${err.message}\n提示：请检查 Gemini API Key 是否正确、网络是否可访问 generativelanguage.googleapis.com。上方内置专业牌义解读不受影响。`;
    } finally {
      btn.disabled = false;
      btn.textContent = '重新生成 AI 深度解牌';
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  init();
})();
