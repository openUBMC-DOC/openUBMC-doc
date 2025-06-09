---
date: 2025/5/16
title: 目录结构文件格式
---
---

每本手册的每篇文档均需要在/docs/public/menu/development下的`menu.json`文件中配置目录结构。《工具指南》手册的`menu.json`文件示例如下：

```json
 {
    "id": "tool_guide",
    "label": {
      "zh": "工具指南",
      "en": "Tool Guide"
    },
    "children": [
      {
        "id": "introduction",
        "label": {
          "zh": "简介",
          "en": "Introduction"
        }
      },
      {
        "id": "bmc_studio_tool",
        "label": {
          "zh": "BMC Studio用户指南",
          "en": "BMC Studio User Guide"
        }
      },
      {
        "id": "cli_tool",
        "label": {
          "zh": "BMC Studio CLI(bingo)",
          "en": "BMC Studio CLI(bingo)"
        }
      }

    ]
  },

```

- id：todo补充具体解释
- label：
    - zh：中文文档名称。
    - en：英文文档名称。

