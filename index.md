---
layout: default
title: 读书笔记
---

# 读书笔记

记录读过的书，以及读完之后还想继续琢磨的问题。

## 笔记目录

{% assign notes = site.pages | where: "kind", "reading-note" | sort: "date" | reverse %}
{% for note in notes %}
- [{{ note.title }}]({{ note.url | relative_url }}) · {{ note.date | date: "%Y-%m-%d" }}
{% else %}
还没有发布笔记。
{% endfor %}

## 添加笔记

在仓库的 `notes/` 目录新建一个 Markdown 文件，例如 `notes/my-first-book.md`。填写下面的开头，再用 Markdown 写正文。提交到 `main` 后，首页会自动收录，按日期从新到旧排列。

```markdown
---
layout: default
kind: reading-note
title: "书名"
date: 2026-12-11
---

## 我想记住的观点

## 我的想法

## 想继续追问的问题
```
