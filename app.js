// 全局变量
let questionsData = {};
let currentCategory = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let isReviewMode = false;

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
    await loadQuestions();
    setupEventListeners();
});

// 加载题目数据
async function loadQuestions() {
    try {
        const response = await fetch('questions.json');
        questionsData = await response.json();
        updateCategoryCards();
    } catch (error) {
        console.error('加载题目失败:', error);
        alert('加载题目失败，请刷新页面重试');
    }
}

// 更新分类卡片
function updateCategoryCards() {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
        const category = card.dataset.category;
        const count = questionsData[category]?.length || 0;
        const countElement = card.querySelector('.question-count');
        countElement.textContent = `${count} 道题目`;
    });
}

// 设置事件监听
function setupEventListeners() {
    // 分类卡片点击
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            startQuiz(category);
        });
    });

    // 开始全部测试
    document.getElementById('start-all-btn').addEventListener('click', () => {
        startQuiz('all');
    });

    // 上一题
    document.getElementById('prev-btn').addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            displayQuestion();
        }
    });

    // 下一题
    document.getElementById('next-btn').addEventListener('click', () => {
        if (currentQuestionIndex < currentQuestions.length - 1) {
            currentQuestionIndex++;
            displayQuestion();
        }
    });

    // 提交答案
    document.getElementById('submit-btn').addEventListener('click', () => {
        showResults();
    });

    // 重新测试
    document.getElementById('retry-btn').addEventListener('click', () => {
        startQuiz(currentCategory);
    });

    // 返回首页
    document.getElementById('back-home-btn').addEventListener('click', () => {
        showScreen('welcome-screen');
    });
    
    // 测试页面的返回首页按钮
    document.getElementById('quiz-back-home-btn').addEventListener('click', () => {
        if (confirm('确定要返回首页吗？当前进度将不会保存。')) {
            showScreen('welcome-screen');
        }
    });
}

// 开始测试
function startQuiz(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    userAnswers = [];
    isReviewMode = false;

    // 准备题目
    if (category === 'all') {
        currentQuestions = [];
        Object.values(questionsData).forEach(questions => {
            currentQuestions = currentQuestions.concat(questions);
        });
        // 打乱题目顺序
        currentQuestions = shuffleArray(currentQuestions);
    } else {
        currentQuestions = [...questionsData[category]];
        currentQuestions = shuffleArray(currentQuestions);
    }

    // 初始化用户答案数组
    userAnswers = new Array(currentQuestions.length).fill(null);

    // 显示测试页面
    showScreen('quiz-screen');
    displayQuestion();
}

// 显示题目
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // 更新进度
    document.getElementById('current-category').textContent = 
        currentCategory === 'all' ? '全部测试' : currentCategory;
    document.getElementById('question-counter').textContent = 
        `${currentQuestionIndex + 1} / ${currentQuestions.length}`;
    
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    // 显示题目
    document.getElementById('question-text').textContent = question.question;

    // 显示选项
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const userAnswer = userAnswers[currentQuestionIndex];
    const correctAnswer = question.answer;
    const hasAnswered = userAnswer !== null;
    
    question.options.forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.answer = option.label;
        
        // 如果已经回答过这道题，显示正确/错误状态
        if (hasAnswered) {
            if (option.label === correctAnswer) {
                optionDiv.classList.add('correct');
            }
            if (option.label === userAnswer && userAnswer !== correctAnswer) {
                optionDiv.classList.add('wrong');
            }
            if (option.label === userAnswer) {
                optionDiv.classList.add('selected');
            }
            optionDiv.style.pointerEvents = 'none';
        }

        optionDiv.innerHTML = `
            <div class="option-label">${option.label}</div>
            <div class="option-text">${option.text}</div>
        `;

        if (!hasAnswered) {
            optionDiv.addEventListener('click', () => selectOption(option.label));
        }
        
        optionsContainer.appendChild(optionDiv);
    });

    // 更新按钮状态
    updateButtons();
}

// 选择选项
function selectOption(answer) {
    if (isReviewMode) return;

    const question = currentQuestions[currentQuestionIndex];
    const correctAnswer = question.answer;
    
    userAnswers[currentQuestionIndex] = answer;
    
    // 更新选项样式，立即显示正确/错误
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
        const optLabel = opt.dataset.answer;
        
        // 显示正确答案（绿色）
        if (optLabel === correctAnswer) {
            opt.classList.add('correct');
        }
        
        // 如果用户选择了错误答案，显示红色
        if (optLabel === answer && answer !== correctAnswer) {
            opt.classList.add('wrong', 'selected');
        } else if (optLabel === answer) {
            opt.classList.add('selected');
        }
        
        // 禁用点击
        opt.style.pointerEvents = 'none';
    });

    updateButtons();
}

// 更新按钮状态
function updateButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');

    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// 显示结果
function showResults() {
    // 计算分数
    let correctCount = 0;
    const wrongQuestions = [];

    currentQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswer = question.answer;

        if (userAnswer === correctAnswer) {
            correctCount++;
        } else {
            wrongQuestions.push({
                question: question.question,
                userAnswer: userAnswer || '未作答',
                correctAnswer: correctAnswer,
                options: question.options
            });
        }
    });

    const totalQuestions = currentQuestions.length;
    const wrongCount = totalQuestions - correctCount;
    const accuracy = ((correctCount / totalQuestions) * 100).toFixed(1);
    const score = Math.round((correctCount / totalQuestions) * 100);

    // 显示结果页面
    showScreen('result-screen');

    // 动画显示分数
    animateScore(score);

    // 显示统计
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('wrong-count').textContent = wrongCount;
    document.getElementById('accuracy-rate').textContent = `${accuracy}%`;

    // 显示错题
    const wrongQuestionsContainer = document.getElementById('wrong-questions');
    if (wrongQuestions.length > 0) {
        wrongQuestionsContainer.innerHTML = '<h3 style="margin-bottom: 1.5rem; font-size: 1.5rem;">错题回顾</h3>';
        wrongQuestions.forEach((item, index) => {
            const wrongItem = document.createElement('div');
            wrongItem.className = 'wrong-question-item';
            wrongItem.innerHTML = `
                <div class="wrong-question-title">${index + 1}. ${item.question}</div>
                <div class="wrong-answer-info">
                    <div class="your-answer">你的答案: ${item.userAnswer}</div>
                    <div class="correct-answer">正确答案: ${item.correctAnswer}</div>
                </div>
            `;
            wrongQuestionsContainer.appendChild(wrongItem);
        });
    } else {
        wrongQuestionsContainer.innerHTML = '<h3 style="color: var(--success); font-size: 1.8rem;">🎉 全部答对！太棒了！</h3>';
    }
}

// 分数动画
function animateScore(targetScore) {
    const scoreNumber = document.getElementById('score-number');
    const scoreFill = document.getElementById('score-progress');
    
    // 添加SVG渐变定义
    const svg = scoreFill.closest('svg');
    if (!svg.querySelector('#scoreGradient')) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#ff6b35;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#f7b801;stop-opacity:1" />
            </linearGradient>
        `;
        svg.insertBefore(defs, svg.firstChild);
    }

    // 数字动画
    let currentScore = 0;
    const duration = 2000;
    const steps = 60;
    const increment = targetScore / steps;
    const stepDuration = duration / steps;

    const timer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(timer);
        }
        scoreNumber.textContent = Math.round(currentScore);
    }, stepDuration);

    // 圆环动画
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (targetScore / 100) * circumference;
    setTimeout(() => {
        scoreFill.style.strokeDashoffset = offset;
    }, 100);
}

// 切换页面
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// 打乱数组
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}
