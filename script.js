// 模拟翻译API与翻译腔检测规则（可替换为真实API）
const dictionary = {
    "hello": "你好",
    "world": "世界",
    "I love translation": "我热爱翻译",
    "The quick brown fox jumps over the lazy dog": "敏捷的棕色狐狸跳过了懒狗",
    "我认为这个项目非常有意义": "I think this project is very meaningful",
    "我们正在进行翻译研究": "We are conducting translation research"
};

// 翻译腔规则库
const translationeseRules = [
    { pattern: /进行(了|着)?(.*?)(工作|研究|学习)/g, suggestion: "避免滥用'进行'，直接用动词更自然。", replace: (m, p1, p2, p3) => p2 + p3 },
    { pattern: /被(.*?)所(.*?)/g, suggestion: "'被...所...'是典型翻译腔，建议改为主动或直接'被'字句。", replace: (m, p1, p2) => "被" + p1 + p2 },
    { pattern: /在(.*?)的(情况|条件)下/g, suggestion: "介词结构过长，可精简为'当...时'或直接状语。", replace: (m, p1, p2) => p1 + "时" },
    { pattern: /非常(.*?)/g, suggestion: "'非常'略显生硬，英语very直译，可换用'十分/很/极其'或省略。", replace: (m, p1) => "很" + p1 },
    { pattern: /我认为(.*?)是(.*?)的/g, suggestion: "'我认为...是...的'带有英语I think...is...的痕迹，建议简化为'我认为...'。", replace: (m, p1, p2) => "我认为" + p1 + p2 }
];

function mockTranslate(text, direction) {
    if (dictionary[text]) return dictionary[text];
    // 简单模拟：直接返回加前缀提示（实际项目可接百度/DeepL/大模型API）
    if (direction === 'zh-en') {
        return "[Mock Translation] " + text.replace(/[\u4e00-\u9fa5]/g, 'X');
    } else {
        return "[模拟翻译结果] 原文含义：" + text;
    }
}

function detectTranslationese(text) {
    let suggestions = [];
    let polished = text;
    translationeseRules.forEach(rule => {
        if (rule.pattern.test(text)) {
            suggestions.push(rule.suggestion);
            polished = polished.replace(rule.pattern, rule.replace);
        }
        rule.pattern.lastIndex = 0; // reset regex
    });
    if (suggestions.length === 0) {
        suggestions.push("✅ 未检测到明显翻译腔，表达较为自然。");
    }
    return { suggestions, polished };
}

document.getElementById('translateBtn').addEventListener('click', () => {
    const sourceText = document.getElementById('sourceText').value.trim();
    const direction = document.getElementById('direction').value;
    if (!sourceText) {
        alert("请输入需要翻译的文本！");
        return;
    }

    const translated = mockTranslate(sourceText, direction);
    const { suggestions, polished } = detectTranslationese(translated);

    document.getElementById('translatedText').innerText = translated;
    const ul = document.getElementById('suggestionsList');
    ul.innerHTML = '';
    suggestions.forEach(s => {
        const li = document.createElement('li');
        li.innerText = s;
        ul.appendChild(li);
    });
    document.getElementById('polishedText').innerText = polished;
    document.getElementById('outputPanel').style.display = 'block';
});
