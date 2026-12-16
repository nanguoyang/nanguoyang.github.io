---
layout: single
title: Guoyang Nan 南郭扬
permalink: /
---

{% assign sections = site.sections | sort: "order" %}
{% assign examples = sections | where: "example", true %}
{% if examples.size > 0 %}
<div class="template-note" data-nosnippet>
  「示例」内容来自 <a href="{{ site.data.navigation.example_url }}">Ruijie Zhu 的主页</a>，仅供参考。
</div>
{% endif %}

{% for item in sections %}
<div class="homepage-section">
  <h2 id="{{ item.slug }}">{{ item.title | escape }}{% if item.example %}<a class="edit-example" href="{{ site.data.navigation.edit_base }}{{ item.relative_path }}" target="_blank" rel="noopener" aria-label="在 GitHub 编辑 {{ item.title | escape }} 示例">示例 <i class="fas fa-pen" aria-hidden="true"></i></a>{% endif %}</h2>
  <div{% if item.example %} data-nosnippet lang="en"{% endif %}>
    {{ item.content | markdownify }}
  </div>
  {% if item.slug == "posts" %}{% include blog-list.html %}{% endif %}
</div>
{% endfor %}
