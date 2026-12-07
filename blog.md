---
layout: page
title: 博客文章
---
{% assign pinned_sorted = site.posts | where_exp: "post", "post.pin != nil" | sort: "pin" %}
{% assign pinned_posts = pinned_sorted | slice: 0, 3 %}
{% assign pinned_urls = pinned_posts | map: "url" %}
<h2>博客文章</h2>
<p id="blogCount">共 {{ site.posts.size }} 篇</p>
<div class="blog-search">
  <svg class="blog-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>
  <input type="text" id="blogSearchInput" class="blog-search-input" placeholder="搜索文章标题关键字…" autocomplete="off" aria-label="搜索文章标题">
  <button type="button" id="blogSearchClear" class="blog-search-clear" title="清除搜索" aria-label="清除搜索">×</button>
</div>
<div class="post-list" id="blogPostList">
  {% for post in pinned_posts %}
    <div class="post-row" data-title="{{ post.title | escape }}">
      <span class="date">{{ post.date | date: '%Y-%m-%d' }}</span>
      <a class="title" href="{{ post.url | relative_url }}"><span class="pin-badge">置顶</span>{{ post.title }}</a>
      <span class="excerpt">{{ post.excerpt | strip_html | truncate: 40 }}</span>
    </div>
  {% endfor %}
  {% for post in site.posts %}
    {% unless pinned_urls contains post.url %}
      <div class="post-row" data-title="{{ post.title | escape }}">
        <span class="date">{{ post.date | date: '%Y-%m-%d' }}</span>
        <a class="title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
        <span class="excerpt">{{ post.excerpt | strip_html | truncate: 40 }}</span>
      </div>
    {% endunless %}
  {% endfor %}
</div>
<div class="blog-empty" id="blogEmpty" style="display:none">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path><path d="M8 11h6"></path></svg>
  <p>没有找到匹配「<span id="blogEmptyKw"></span>」的文章</p>
  <p class="hint">换个标题关键字试试</p>
</div>
<script src="{{ '/assets/js/blog-search.js' | relative_url }}" defer></script>
