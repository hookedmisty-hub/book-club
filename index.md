---
layout: default
title: 读书笔记
---

<section class="intro" aria-labelledby="archive-title">
  <h1 id="archive-title">个人阅读档案</h1>
  <p>记录读过的书，以及读完之后还想继续琢磨的问题。</p>
</section>

<section aria-labelledby="archive-list">
  <div class="section-heading">
    <h2 id="archive-list">笔记目录</h2>
  </div>
  {% assign notes = site.pages | where: "kind", "reading-note" | sort: "date" | reverse %}
  {% if notes.size > 0 %}
  {% assign books = notes | group_by: "book" %}
  <details class="book-filter" hidden>
    <summary>按书名筛选</summary>
    <div class="book-menu">
      <input type="search" aria-label="输入书名" placeholder="输入书名" autocomplete="off">
      <div class="book-options" role="group" aria-label="书名选项">
        <button type="button" aria-pressed="true">全部</button>
        {% for book in books %}
        <button type="button" data-book="{{ book.name | escape }}" aria-pressed="false">{% if book.name == empty %}未填写书名{% else %}{{ book.name | escape }}{% endif %}</button>
        {% endfor %}
      </div>
      <p class="book-empty" role="status" hidden>没有匹配的书名。</p>
    </div>
  </details>
  {% endif %}
  {% for note in notes %}
  <article class="archive-entry" data-book="{{ note.book | escape }}">
    {% if note.author or note.book %}
    <p class="book-meta">{% if note.author %}{{ note.author | escape }}{% endif %}{% if note.author and note.book %} · {% endif %}{% if note.book %}《{{ note.book | escape }}》{% endif %}</p>
    {% endif %}
    <h3><a href="{{ note.url | relative_url }}">{{ note.headline | default: note.title | escape }}</a></h3>
    {% if note.summary %}<p class="entry-summary">{{ note.summary | escape }}</p>{% endif %}
    {% if note.date %}
    <time datetime="{{ note.date | date: '%Y-%m-%d' }}">{{ note.date | date: '%Y年%m月%d日' }}</time>
    {% endif %}
  </article>
  {% else %}
  <p class="empty">还没有发布笔记。</p>
  {% endfor %}
</section>

<script src="{{ '/assets/book-tags.js' | relative_url }}" defer></script>
