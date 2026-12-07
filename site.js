const copyButton = document.querySelector('#copy-citation');
copyButton.addEventListener('click', async () => {
  const citation = document.querySelector('#bibtex');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    status.textContent = 'BibTeX copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'BibTeX selected. Copy it with your keyboard.';
  }
});

// The timestamps follow the rendered narration rather than estimated slide durations.
const overviewChapters = [
  {
    "title": "Motivation",
    "seconds": 0.0
  },
  {
    "title": "Motivation case",
    "seconds": 12.583333333333334
  },
  {
    "title": "Method",
    "seconds": 53.958333333333336
  },
  {
    "title": "Chery-SQL",
    "seconds": 86.95833333333333
  },
  {
    "title": "Performance",
    "seconds": 125.33333333333333
  },
  {
    "title": "Generalization",
    "seconds": 166.04166666666666
  },
  {
    "title": "Ablation and resources",
    "seconds": 186.25
  },
  {
    "title": "SalesFlow",
    "seconds": 201.91666666666666
  },
  {
    "title": "Explore PROVE",
    "seconds": 223.25
  }
];
const overviewVideo = document.querySelector('#overview-video');
const chapterList = document.querySelector('.video-chapters');
for (const chapter of overviewChapters) {
  const button = document.createElement('button');
  button.type = 'button';
  const seconds = Math.floor(chapter.seconds);
  const timestamp = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const time = document.createElement('time');
  time.textContent = timestamp;
  button.append(time, document.createTextNode(chapter.title));
  button.setAttribute('aria-label', `Play ${chapter.title} at ${timestamp}`);
  button.addEventListener('click', async () => {
    overviewVideo.currentTime = chapter.seconds;
    try {
      await overviewVideo.play();
    } catch {
      overviewVideo.focus();
    }
  });
  chapterList.append(button);
}

// Count each production page load once. README badges use only the read endpoint.
// Do not count localhost previews or embedded method pages.
if (location.hostname === 'simon-xu-dev.github.io'
    && /^\/prove-project\/(?:index\.html)?$/.test(location.pathname)) {
  fetch('https://countapi.mileshilliard.com/api/v1/hit/chery_nextai_prove_project_page_views', {
    cache: 'no-store',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true
  }).catch(() => { /* Counter availability never blocks the project page. */ });
}
