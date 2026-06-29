# 智慧树作业题目提取器（精准DOM版）

基于 DOM 精准提取的油猴脚本，支持智慧树/超星平台作业题目提取，输出标准试卷竖向排版格式。

## 功能

- 基于 DOM 选择器精准提取，不依赖页面文字解析
- 兼容单选题、判断题等多种题型
- 自动提取题干、选项、参考答案
- 标准试卷格式排版，一键复制到剪贴板
- 页面悬浮按钮，点击即用

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 浏览器扩展
2. 点击下方链接安装脚本：

   [直接安装脚本](https://raw.githubusercontent.com/aurora999smile/zhihuishu-extractor/main/zhihuishu-extractor.user.js)

   或在 Tampermonkey 中新建脚本，将代码粘贴进去。

## 使用方法

1. 打开智慧树/超星作业页面，等待页面完全加载
2. 点击页面右上角的绿色 **📝 提取题目（试卷格式）** 按钮
3. 题目已自动复制到剪贴板，粘贴到任意位置即可

## 输出格式

```
第1题
题干内容
  A. 选项A
  B. 选项B
  C. 选项C
  D. 选项D
参考答案：A
```

## 支持平台

- `*.zhihuishu.com`（智慧树）
- `*.chaoxing.com`（超星学习通）

## 许可证

[MIT License](LICENSE)
