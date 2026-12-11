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
  {% for note in notes %}
  <article class="archive-entry">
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

<details class="add-note">
  <summary>如何添加笔记</summary>
  <p>在 <code>notes/</code> 新建 Markdown 文件，以日期命名，例如 <code>2026-12-11.md</code>。同一天有多篇时，新增的笔记依次使用 <code>2026-12-11-01.md</code>、<code>2026-12-11-02.md</code>。复制下方文件头并替换示例内容。使用二级标题划分正文，发布后这些标题会出现在文章目录里。</p>
  <pre><code>---
layout: default
kind: reading-note
title: "文章标题"
book: "书名"
author: "作者"
summary: "给首页读者的一句摘要"
date: 2026-12-11
---

## 我想记住的观点

## 我的想法

## 想继续追问的问题
</code></pre>
</details>
