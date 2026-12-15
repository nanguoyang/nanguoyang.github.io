---
layout: single
title: Guoyang Nan 南郭扬
permalink: /
---

## Biography

Hi, I’m Guoyang Nan. Welcome to my personal homepage and blog.
{:lang="en"}

你好，我是南郭扬。这里是我的个人主页，往下可以读到我的[博客文章](#posts)。
{:lang="zh-Hans"}

## Posts

{% for post in site.posts %}
<div class="post-item" lang="zh-Hans">
  <h3 class="post-heading"><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
  <p class="post-summary"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time> · {{ post.summary | escape }}</p>
</div>
{% endfor %}
