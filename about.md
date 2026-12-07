---
layout: page
title: 关于
---
<div class="about-head">
  <div class="avatar">E</div>
  <div>
    <h1 style="margin:0;">{{ site.author }}</h1>
    <p style="margin:4px 0 0;color:var(--text-soft);">Android Developer · 江苏 苏州</p>
  </div>
</div>
<p class="hero-motto">人生如棋，落子无悔。如箭离弦，永不回头。</p>

<h2>关于我</h2>
<p>我是 EWorld，一名 Android 开发工程师，同时具备 Web 前端、小程序和 HarmonyOS 开发能力，关注性能优化和开发架构。</p>

<h2>技能</h2>
<div class="tags">
  <span class="tag-pill">Android</span>
  <span class="tag-pill">Kotlin</span>
  <span class="tag-pill">Java</span>
  <span class="tag-pill">HarmonyOS</span>
  <span class="tag-pill">Web</span>
  <span class="tag-pill">小程序</span>
</div>

<h2>联系 / 关注</h2>
<div class="grid cols-5">
  {% for link in site.data.links %}
    {% include link-card.html link=link %}
  {% endfor %}
</div>

{% include gzh-modal.html %}
<script src="{{ '/assets/js/gzh-modal.js' | relative_url }}" defer></script>

<h2>更新日志</h2>
<ul class="changelog">
  <li><span class="date">2017-01-10</span>原站基于 Jekyll：字符雨开场、旋转卡片导航，外链 jQuery（百度 CDN）。</li>
  <li><span class="date">2026-11-10</span>站点重构：升级为 Jekyll 数据驱动；视觉大升级；新增博客/作品集；新增深色/浅色/跟随系统切换。</li>
</ul>
