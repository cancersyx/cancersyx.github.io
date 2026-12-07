---
layout: page
title: 软件作品
---
<h2>软件作品</h2>
<p>我做过的一些东西</p>
<div class="filter-bar" id="filterBar">
  <button type="button" class="filter-pill active" data-filter="all">全部</button>
  <button type="button" class="filter-pill" data-filter="Android">Android</button>
  <button type="button" class="filter-pill" data-filter="HarmonyOS">HarmonyOS</button>
  <button type="button" class="filter-pill" data-filter="小程序">小程序</button>
  <button type="button" class="filter-pill" data-filter="网站">网站</button>
  <button type="button" class="filter-pill" data-filter="插件">插件</button>
  <button type="button" class="filter-pill" data-filter="Windows">Windows</button>
</div>
<div class="grid cols-3" id="projectGrid">
  {% for project in site.data.projects %}
    {% include project-card.html project=project %}
  {% endfor %}
</div>

<div class="notice-modal" id="noticeModal" hidden>
  <div class="notice-modal__overlay" data-close></div>
  <div class="notice-modal__panel" role="dialog" aria-modal="true" aria-labelledby="noticeModalTitle" aria-describedby="noticeModalDesc">
    <button type="button" class="notice-modal__close" data-close aria-label="关闭弹窗">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <div class="notice-modal__icon">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 8v6l4 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <h3 class="notice-modal__title" id="noticeModalTitle"></h3>
    <span class="notice-modal__badge" id="noticeModalBadge"></span>
    <p class="notice-modal__desc" id="noticeModalDesc"></p>
    <button type="button" class="notice-modal__ok" data-close>我知道了</button>
    <p class="notice-modal__hint">你可以继续浏览其他作品</p>
  </div>
</div>

<script src="{{ '/assets/js/projects.js' | relative_url }}" defer></script>
