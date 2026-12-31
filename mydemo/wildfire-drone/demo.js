'use strict';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  for (const { target: video, intersectionRatio } of entries) {
    if (intersectionRatio < 0.35) {
      video.pause();
    } else if (!reducedMotion.matches && !navigator.connection?.saveData) {
      // Browsers may require a tap; the native controls are always available.
      video.play().catch(() => {});
    }
  }
}, { threshold: 0.35 });

document.querySelectorAll('[data-demo-video]').forEach(video => {
  const note = video.closest('section').querySelector('.video-tools p');
  if (reducedMotion.matches || navigator.connection?.saveData || !observer) {
    note.textContent = '소리 없는 시뮬레이션 영상 · 재생 버튼으로 시작하세요';
  }
  if (observer) observer.observe(video);
  const replay = document.querySelector('[data-replay="' + video.id + '"]');
  replay.addEventListener('click', () => {
    video.currentTime = 0;
    video.play().catch(() => { note.textContent = '영상의 재생 버튼을 눌러 시작하세요'; });
  });
  video.addEventListener('error', () => {
    note.textContent = '영상을 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
  });
});
