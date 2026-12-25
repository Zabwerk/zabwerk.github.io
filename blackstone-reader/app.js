/* ==========================================================================
   BlackStone Reader — Official Landing Page Interactions
   ========================================================================== */

// 后续配置真实下载链接时，只需将 enabled 改为 true 并填入 url 即可一键生效
const DOWNLOAD_CONFIG = {
  enabled: false,
  version: 'V0.1.0',
  url: '', // 例如：https://github.com/Zabwerk/BlackStone_Reader/releases/latest
};

(function () {
  const root = document.documentElement;

  /* 1. Page Theme Toggle (黑石夜 / 纸白) */
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const savedTheme = localStorage.getItem('bs-landing-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }
  const syncThemeLabel = () => {
    const isDark = root.getAttribute('data-theme') !== 'light';
    if (themeLabel) themeLabel.textContent = isDark ? '黑石夜' : '纸白';
  };
  syncThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('bs-landing-theme', next);
      syncThemeLabel();
    });
  }

  /* 2. Interactive Reader Workbench */
  const readerApp = document.getElementById('readerApp');
  const pageChapter = document.getElementById('pageChapter');
  const pageHeading = document.getElementById('pageHeading');
  const pagePara1 = document.getElementById('pagePara1');
  const pagePara2 = document.getElementById('pagePara2');

  const BOOKS = {
    dl: {
      chapter: '第 3 章 · 反向传播与梯度流',
      heading: '3.2 残差连接与梯度消失缓解',
      para1: '当深度神经网络的层数不断增加时，链式求导过程中的连乘效应极易引发梯度消失或梯度爆炸。<mark class="hl-amber" id="anchorTarget42">通过引入跨层恒等映射（Identity Shortcut），梯度可以直接沿捷径回传至浅层参数</mark>，从而显著改善深层网络的可优化性。',
      para2: '在工程实践中，配合批归一化（Batch Normalization）与恰当的权重初始化策略，<span class="hl-underline" id="anchorTarget43">残差结构能够让上百层的网络保持稳定的收敛曲线</span>，并作为现代 Transformer 架构的基础构件延续至今。',
    },
    stat: {
      chapter: '第 7 章 · 支持向量机',
      heading: '7.1 线性可分支持向量机与最大间隔',
      para1: '给定线性可分训练数据集，存在无穷多个分离超平面可将两类数据正确分开。<mark class="hl-amber" id="anchorTarget42">支持向量机通过最大化几何间隔，寻找唯一的最优分离超平面</mark>，从而在未知样本上获得更强的泛化能力。',
      para2: '利用拉格朗日对偶性，原凸二次规划问题可转化为对偶问题求解，<span class="hl-underline" id="anchorTarget43">最终决策边界仅由少数位于间隔边界上的支持向量决定</span>。',
    },
    design: {
      chapter: '第 1 章 · 日用品中的心理学',
      heading: '1.3 示能（Affordance）与清晰反馈',
      para1: '优秀工具的界面不需要冗长的说明书。<mark class="hl-amber" id="anchorTarget42">当物理形态与视觉层级天然暗示了可执行的动作，用户的注意力就能留在思考本身</mark>，而不是与软件菜单搏斗。',
      para2: '在数字阅读场景中，克制的留白、稳定的排版节奏与即时的批注反馈，<span class="hl-underline" id="anchorTarget43">共同构成了沉浸式知识工作的底层体验</span>。',
    },
  };

  // Book Tabs
  document.querySelectorAll('[data-book-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-book-tab');
      const book = BOOKS[key];
      if (!book) return;
      document.querySelectorAll('[data-book-tab]').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      if (pageChapter) pageChapter.textContent = book.chapter;
      if (pageHeading) pageHeading.textContent = book.heading;
      if (pagePara1) pagePara1.innerHTML = book.para1;
      if (pagePara2) pagePara2.innerHTML = book.para2;
    });
  });

  // Reading Mode Switcher (Single / Double / Split)
  const secondaryChapter = document.getElementById('secondaryChapter');
  const secondaryPageNum = document.getElementById('secondaryPageNum');
  const secondaryHeading = document.getElementById('secondaryHeading');
  const secondaryPara1 = document.getElementById('secondaryPara1');
  const secondaryFormula = document.getElementById('secondaryFormula');
  const secondaryPara2 = document.getElementById('secondaryPara2');

  const SECONDARY_CONTENT = {
    double: {
      chapter: '第 3 章 · 反向传播与梯度流（右页）',
      pageNum: 'P.43',
      heading: '3.3 恒等映射与梯度直通分析',
      para1: '在双页对照模式下，翻页一次前进两页，更贴近纸质教材与论文打印稿的摊开阅读体验，方便跨页对照公式推导与图表。',
      formula: 'x<sub>L</sub> = x<sub>l</sub> + &Sigma;<sub>i=l..L-1</sub> F(x<sub>i</sub>, W<sub>i</sub>)',
      para2: '<mark class="hl-green">切换至「双书分屏」</mark>后，右侧还可同时打开另一本参考书或英文原版论文，左右独立滚动与批注。',
    },
    split: {
      chapter: '对照书目 · Attention Is All You Need',
      pageNum: 'P.03',
      heading: '3.1 Residual Connection & LayerNorm',
      para1: 'We employ a residual connection around each of the two sub-layers, followed by layer normalization. That is, the output of each sub-layer is:',
      formula: 'LayerNorm(x + Sublayer(x))',
      para2: '<mark class="hl-green">双书分屏对照模式</mark>适合论文精读、中英原版对照或教材与习题集同步翻阅，左右页面可独立滚动与批注。',
    },
  };

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      document.querySelectorAll('[data-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (readerApp && mode) readerApp.setAttribute('data-reader-mode', mode);
      const content = SECONDARY_CONTENT[mode];
      if (content) {
        if (secondaryChapter) secondaryChapter.textContent = content.chapter;
        if (secondaryPageNum) secondaryPageNum.textContent = content.pageNum;
        if (secondaryHeading) secondaryHeading.textContent = content.heading;
        if (secondaryPara1) secondaryPara1.textContent = content.para1;
        if (secondaryFormula) secondaryFormula.innerHTML = content.formula;
        if (secondaryPara2) secondaryPara2.innerHTML = content.para2;
      }
    });
  });

  // 4 Built-in Reading Themes
  document.querySelectorAll('[data-rtheme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-rtheme');
      document.querySelectorAll('[data-rtheme]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (readerApp && theme) readerApp.setAttribute('data-reader-theme', theme);
    });
  });

  // Free Textbox Toggle & Dragging
  const freeTextbox = document.getElementById('freeTextbox');
  const textboxHandle = document.getElementById('textboxHandle');
  const toggleTextboxBtn = document.getElementById('toggleTextboxBtn');
  const primaryPage = document.getElementById('primaryPage');

  if (toggleTextboxBtn && freeTextbox) {
    toggleTextboxBtn.addEventListener('click', () => {
      const isHidden = freeTextbox.hasAttribute('hidden');
      if (isHidden) {
        freeTextbox.removeAttribute('hidden');
        toggleTextboxBtn.classList.add('active');
      } else {
        freeTextbox.setAttribute('hidden', '');
        toggleTextboxBtn.classList.remove('active');
      }
    });
  }

  if (textboxHandle && freeTextbox && primaryPage) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    textboxHandle.addEventListener('pointerdown', (e) => {
      if (window.innerWidth <= 640) return;
      dragging = true;
      textboxHandle.setPointerCapture(e.pointerId);
      const pageRect = primaryPage.getBoundingClientRect();
      const boxRect = freeTextbox.getBoundingClientRect();
      origLeft = boxRect.left - pageRect.left;
      origTop = boxRect.top - pageRect.top;
      startX = e.clientX;
      startY = e.clientY;
      freeTextbox.style.right = 'auto';
      freeTextbox.style.bottom = 'auto';
      freeTextbox.style.left = origLeft + 'px';
      freeTextbox.style.top = origTop + 'px';
    });

    textboxHandle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxX = Math.max(0, primaryPage.clientWidth - freeTextbox.offsetWidth - 8);
      const maxY = Math.max(0, primaryPage.clientHeight - freeTextbox.offsetHeight - 8);
      const nextX = Math.min(maxX, Math.max(8, origLeft + dx));
      const nextY = Math.min(maxY, Math.max(8, origTop + dy));
      freeTextbox.style.left = nextX + 'px';
      freeTextbox.style.top = nextY + 'px';
    });

    textboxHandle.addEventListener('pointerup', () => {
      dragging = false;
    });
  }

  // Formula OCR Toggle & Copy
  const toggleOcrBtn = document.getElementById('toggleOcrBtn');
  const ocrResult = document.getElementById('ocrResult');
  const formulaBox = document.getElementById('formulaBox');
  const copyLatexBtn = document.getElementById('copyLatexBtn');

  if (toggleOcrBtn && ocrResult && formulaBox) {
    toggleOcrBtn.addEventListener('click', () => {
      const isHidden = ocrResult.hasAttribute('hidden');
      if (isHidden) {
        ocrResult.removeAttribute('hidden');
        formulaBox.classList.add('ocr-active');
        toggleOcrBtn.classList.add('active');
      } else {
        ocrResult.setAttribute('hidden', '');
        formulaBox.classList.remove('ocr-active');
        toggleOcrBtn.classList.remove('active');
      }
    });
  }

  if (copyLatexBtn) {
    copyLatexBtn.addEventListener('click', () => {
      const latex = '\\frac{\\partial \\mathcal{L}}{\\partial x} = \\frac{\\partial \\mathcal{L}}{\\partial y}\\left(1 + \\frac{\\partial \\mathcal{F}(x, W_i)}{\\partial x}\\right)';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(latex).catch(() => {});
      }
      copyLatexBtn.textContent = '已复制';
      setTimeout(() => {
        copyLatexBtn.textContent = '复制 LaTeX';
      }, 1400);
    });
  }

  // Notebook Anchor Jump Highlight
  document.querySelectorAll('[data-jump-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-jump-target');
      const target = document.getElementById(targetId);
      if (!target) return;
      target.classList.remove('anchor-pulse');
      void target.offsetWidth;
      target.classList.add('anchor-pulse');
      setTimeout(() => target.classList.remove('anchor-pulse'), 1400);
    });
  });

  /* 3. Download Modal */
  const modal = document.getElementById('downloadModal');
  const closeBtns = [
    document.getElementById('closeModalBtn'),
    document.getElementById('closeModalBtn2'),
  ];
  const modalPrimaryAction = document.getElementById('modalPrimaryAction');

  if (DOWNLOAD_CONFIG.enabled && DOWNLOAD_CONFIG.url && modalPrimaryAction) {
    modalPrimaryAction.setAttribute('href', DOWNLOAD_CONFIG.url);
    modalPrimaryAction.setAttribute('target', '_blank');
    modalPrimaryAction.setAttribute('rel', 'noopener noreferrer');
    modalPrimaryAction.textContent = `立即下载 ${DOWNLOAD_CONFIG.version}`;
  }

  const openModal = () => {
    if (!modal) return;
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-download]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  closeBtns.forEach((btn) => {
    if (btn) btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) {
      closeModal();
    }
  });
})();
