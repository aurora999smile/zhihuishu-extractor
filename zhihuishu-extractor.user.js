// ==UserScript==
// @name         智慧树作业题目提取器（精准DOM版）
// @namespace    https://github.com/aurora999smile/zhihuishu-extractor
// @version      5.1
// @description  基于DOM精准提取，兼容单选/判断，标准试卷竖向排版
// @author       aurora999smile
// @match        *://*.zhihuishu.com/*
// @match        *://*.chaoxing.com/*
// @grant        GM_setClipboard
// @grant        GM_notification
// @license      MIT
// @homepage     https://github.com/aurora999smile/zhihuishu-extractor
// @supportURL   https://github.com/aurora999smile/zhihuishu-extractor/issues
// @downloadURL  https://raw.githubusercontent.com/aurora999smile/zhihuishu-extractor/main/zhihuishu-extractor.user.js
// @updateURL    https://raw.githubusercontent.com/aurora999smile/zhihuishu-extractor/main/zhihuishu-extractor.meta.js
// ==/UserScript==

(function() {
    'use strict';

    function extractQuestions() {
        const questionContainers = document.querySelectorAll('.subjecttype-div');

        if (questionContainers.length === 0) {
            alert('未找到题目容器，请确认页面已完全加载。');
            return;
        }

        const result = [];
        let questionIndex = 1;

        questionContainers.forEach(container => {
            const titleP = container.querySelector('.subjectTitle-p');
            let stem = '';
            if (titleP) {
                stem = titleP.innerText.trim().replace(/\s+/g, ' ');
            }
            if (!stem) return;

            const options = [];
            const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F'];

            const optionSpans = container.querySelectorAll('.Choicecontent-span');
            if (optionSpans.length > 0) {
                optionSpans.forEach((span, idx) => {
                    const optText = span.innerText.trim();
                    if (optText && idx < optionLabels.length) {
                        options.push(`${optionLabels[idx]}. ${optText}`);
                    }
                });
            } else {
                const radioLabels = container.querySelectorAll('.el-radio__label');
                radioLabels.forEach((label, idx) => {
                    const optText = label.innerText.trim();
                    if (optText && idx < optionLabels.length) {
                        options.push(`${optionLabels[idx]}. ${optText}`);
                    }
                });
            }

            let answer = '';
            const answerDiv = container.querySelector('.Referenceanswer-div');
            if (answerDiv) {
                const answerRight = answerDiv.querySelector('.Referenceanswer-r');
                if (answerRight) {
                    answer = answerRight.innerText.trim();
                }
            }

            let qText = `第${questionIndex}题\r\n`;
            qText += `${stem}\r\n`;

            if (options.length > 0) {
                qText += options.map(opt => `  ${opt}`).join('\r\n');
            }

            if (answer) {
                qText += `\r\n参考答案：${answer}`;
            }

            result.push(qText);
            questionIndex++;
        });

        if (result.length === 0) {
            alert('未提取到有效题目，请确认页面已完全加载。');
            return;
        }

        const output = result.join('\r\n\r\n');

        console.log('提取结果:\n', output);
        GM_setClipboard(output);
        GM_notification({
            text: `已提取 ${result.length} 道题目，已复制到剪贴板`,
            title: '提取完成',
            timeout: 3000
        });
        alert(`✅ 已提取 ${result.length} 道题目，试卷格式，已复制到剪贴板！`);
    }

    function addButton() {
        if (document.getElementById('zhihuishu-extract-btn')) return;
        const btn = document.createElement('button');
        btn.id = 'zhihuishu-extract-btn';
        btn.textContent = '📝 提取题目（试卷格式）';
        btn.style.position = 'fixed';
        btn.style.top = '10px';
        btn.style.right = '10px';
        btn.style.zIndex = '9999';
        btn.style.padding = '10px 20px';
        btn.style.background = '#4CAF50';
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';
        btn.style.fontSize = '16px';
        btn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.3)';
        btn.onclick = extractQuestions;
        document.body.appendChild(btn);
    }

    if (document.readyState === 'complete') {
        addButton();
    } else {
        window.addEventListener('load', addButton);
    }
})();
