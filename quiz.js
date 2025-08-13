/*
 * quiz.js
 * Enhanced quiz functionality with solutions and detailed feedback
 */

document.addEventListener('DOMContentLoaded', function() {
    const quizForm = document.getElementById('quizForm');
    const resultsSection = document.getElementById('quizResults');
    const scoreDisplay = document.getElementById('score');
    const retakeButton = document.getElementById('retakeQuiz');
    const progressBar = document.getElementById('quizProgress');
    const timerDisplay = document.getElementById('quizTimer');
    const shareButton = document.getElementById('shareResults');
    const scoreHistory = document.getElementById('scoreHistory').querySelector('ul');
    
    let timer;
    let seconds = 0;
    let quizStarted = false;
    const QUIZ_TIME_LIMIT = 180; // 3 minutes

    const correctAnswers = {
        htmlQuestion: {
            value: '1',
            text: 'Hyper Text Markup Language',
            explanation: 'HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser.'
        },
        cssSelectors: {
            values: ['1', '2', '3'],
            text: ['.class', '#id', 'element'],
            explanation: 'All three are valid CSS selectors. Classes (.), IDs (#), and element names are the basic selectors in CSS.'
        },
        jsDataType: {
            value: '3',
            text: 'Integer',
            explanation: 'Integer is not a JavaScript data type. JavaScript uses Number type for both integers and floating-point numbers.'
        },
        htmlPurpose: {
            value: '2',
            text: 'To create the structure of a web page',
            explanation: 'HTML is used to define the structure and content of web pages, while CSS handles styling and JavaScript handles interactivity.'
        },
        linkTag: {
            value: '1',
            text: '<a>',
            explanation: 'The <a> tag is used to create hyperlinks in HTML, while <link> is used for external resources and <href> is not a valid HTML tag.'
        },
        htmlStructure: {
            value: '2',
            text: '<html> <head> <body>',
            explanation: 'The correct HTML document structure starts with <html>, contains <head> for metadata, and <body> for content.'
        },
        cssPurpose: {
            value: '1',
            text: 'To define the layout and styling of a webpage',
            explanation: 'CSS (Cascading Style Sheets) is specifically designed for controlling the visual presentation of web pages.'
        },
        colorProperty: {
            value: '3',
            text: 'color',
            explanation: 'The "color" property is used to set text color, while "background-color" is for background and "text-color" is not a valid CSS property.'
        },
        cssSymbol: {
            value: '2',
            text: 'An ID selector',
            explanation: 'The # symbol in CSS is used to select elements by their ID attribute.'
        },
        jsPurpose: {
            value: '2',
            text: 'Adding interactivity to web pages',
            explanation: 'JavaScript is primarily used to add dynamic behavior and interactivity to web pages.'
        }
    };

    function startTimer() {
        if (timer) {
            clearInterval(timer);
        }
        
        seconds = 0;
        quizStarted = true;
        progressBar.style.width = '0%';
        progressBar.classList.remove('warning', 'danger');
        timerDisplay.textContent = 'Time: 00:00';
        
        timer = setInterval(() => {
            seconds++;
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            timerDisplay.textContent = `Time: ${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
            
            const progress = (seconds / QUIZ_TIME_LIMIT) * 100;
            progressBar.style.width = `${Math.min(progress, 100)}%`;
            
            if (progress > 70) {
                progressBar.classList.add('danger');
            } else if (progress > 40) {
                progressBar.classList.add('warning');
            }
            
            if (seconds >= QUIZ_TIME_LIMIT) {
                clearInterval(timer);
                quizForm.dispatchEvent(new Event('submit'));
            }
        }, 1000);
    }

    function updateProgress() {
        const totalQuestions = document.querySelectorAll('.question').length;
        const answeredQuestions = document.querySelectorAll('input:checked, select[value!=""]').length;
        const progress = (answeredQuestions / totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function calculateScore() {
        let score = 0;
        let feedback = [];
        let detailedResults = [];

        // Process each question
        Object.entries(correctAnswers).forEach(([questionName, answerData]) => {
            const questionElement = document.querySelector(`[name="${questionName}"]`);
            if (!questionElement) return;

            // Handle different question types
            if (questionName === 'cssSelectors') {
                const selected = Array.from(document.querySelectorAll(`input[name="${questionName}"]:checked`))
                    .map(cb => cb.value);
                const isCorrect = selected.length === answerData.values.length &&
                    selected.every(val => answerData.values.includes(val));
                
                if (isCorrect) score++;
                
                detailedResults.push({
                    question: questionElement.closest('.question').querySelector('h3').textContent,
                    userAnswer: selected.map(val => answerData.text[answerData.values.indexOf(val)]).join(', '),
                    correctAnswer: answerData.text.join(', '),
                    isCorrect,
                    explanation: answerData.explanation
                });
            } else {
                const selectedValue = questionElement.type === 'select-one' 
                    ? questionElement.value 
                    : document.querySelector(`input[name="${questionName}"]:checked`)?.value;
                
                const isCorrect = selectedValue === answerData.value;
                if (isCorrect) score++;

try{

const   userAnswer= selectedValue ? (questionElement.type === 'select-one' 
                        ? questionElement.options[questionElement.selectedIndex].text 
                        : document.querySelector(`input[name="${questionName}"][value="${selectedValue}"]`)
                            .parentElement.textContent.trim())
                        : 'Not answered';

console.log(selectedValue,questionName, userAnswer);

const userValue = userAnswer.replace(/>/g, "&gt;").replace(/</g, "&lt;");
const correctAnswer =  answerData.text.replace(/>/g, "&gt;").replace(/</g, "&lt;");


                detailedResults.push({
                    question: questionElement.closest('.question').querySelector('h3').textContent,
                  userAnswer: userValue,
                    correctAnswer,
                    isCorrect,
                    explanation: answerData.explanation
                });

} catch (e){
console.error(e);}
            }
        });

        // Generate feedback HTML
        const feedbackHTML = detailedResults.map((result, index) => `
    <div class="question-result ${result.isCorrect ? 'correct' : 'incorrect'}">
        <h4>Question ${index + 1}</h4>
        <p><strong>Your Answer:</strong> <span>${result.userAnswer}</span></p>
        <p><strong>Correct Answer:</strong> <span>${result.correctAnswer}</span></p>
        <p><strong>Explanation:</strong> <span>${result.explanation}</span></p>
    </div>
`).join('');

        return {
            score: Math.round((score / 10) * 100),
            feedback: feedbackHTML
        };
    }

    function saveScore(score) {
        const scores = JSON.parse(localStorage.getItem('quizScores') || '[]');
        const date = new Date().toLocaleDateString();
        scores.push({ score, date, time: seconds });
        localStorage.setItem('quizScores', JSON.stringify(scores));
        updateScoreHistory();
    }

    function updateScoreHistory() {
        const scores = JSON.parse(localStorage.getItem('quizScores') || '[]');
        scoreHistory.innerHTML = scores
            .slice(-5)
            .map(s => {
                const minutes = Math.floor(s.time / 60);
                const secs = s.time % 60;
                return `<li>Score: ${s.score}% - Time: ${minutes}:${secs.toString().padStart(2, '0')} (${s.date})</li>`;
            })
            .join('');
    }

    function showResults(scoreData) {
        clearInterval(timer);
        scoreDisplay.textContent = `${scoreData.score}%`;
        
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'feedback';
        feedbackDiv.innerHTML = `
            <h3>Detailed Results</h3>
            ${scoreData.feedback}
        `;
        
        const existingFeedback = document.querySelector('.feedback');
        if (existingFeedback) {
            existingFeedback.remove();
        }
        
        resultsSection.appendChild(feedbackDiv);
        resultsSection.classList.remove('hidden');
        saveScore(scoreData.score);
        
        // Disable form inputs
        quizForm.querySelectorAll('input, select').forEach(element => {
            element.disabled = true;
        });

        // Highlight correct answers
        document.querySelectorAll('.question').forEach(question => {
            question.classList.add('answered');
        });
    }

    quizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const scoreData = calculateScore();
        showResults(scoreData);
    });

    quizForm.addEventListener('input', function onFirstInput() {
        if (!quizStarted) {
            startTimer();
        }
    });

    quizForm.querySelectorAll('input, select').forEach(element => {
        element.addEventListener('change', updateProgress);
    });

    retakeButton.addEventListener('click', function() {
        quizForm.reset();
        resultsSection.classList.add('hidden');
        
        clearInterval(timer);
        seconds = 0;
        quizStarted = false;
        timerDisplay.textContent = 'Time: 00:00';
        progressBar.style.width = '0%';
        progressBar.classList.remove('warning', 'danger');
        
        quizForm.querySelectorAll('input, select').forEach(element => {
            element.disabled = false;
        });

        document.querySelectorAll('.question').forEach(question => {
            question.classList.remove('answered');
        });
        
        const feedback = document.querySelector('.feedback');
        if (feedback) {
            feedback.remove();
        }
    });

    shareButton.addEventListener('click', function() {
        const score = scoreDisplay.textContent;
        const time = `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
        const text = `I scored ${score} on the Web Development Quiz in ${time}!`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Web Development Quiz Results',
                text: text
            }).catch(console.error);
        } else {
            try {
                navigator.clipboard.writeText(text).then(() => {
                    alert('Result copied to clipboard!\n\n' + text);
                });
            } catch {
                alert('Copy this text to share:\n\n' + text);
            }
        }
    });

    updateScoreHistory();
});