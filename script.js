// Typing Speed Test Application
class TypingSpeedTest {
    constructor() {
        this.testDuration = 60; // seconds
        this.difficulty = 'easy';
        this.isTestActive = false;
        this.startTime = null;
        this.endTime = null;
        this.currentWordIndex = 0;
        this.currentCharIndex = 0;
        this.words = [];
        this.userInput = '';
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.totalKeystrokes = 0;
        this.timer = null;
        this.timeRemaining = 0;
        
        // Text samples for different difficulties
        this.textSamples = {
            easy: [
                "The quick brown fox jumps over the lazy dog. This is a simple sentence for beginners to practice typing.",
                "Hello world! Welcome to our typing test. Practice makes perfect when learning to type faster.",
                "The sun shines bright in the sky. Birds fly high above the trees. Nature is beautiful and peaceful.",
                "Learning to type is an important skill. It helps you work faster on computers and improves productivity.",
                "Good morning! Today is a wonderful day. Let's practice typing and improve our speed together."
            ],
            medium: [
                "The development of artificial intelligence has revolutionized numerous industries, from healthcare to transportation, creating unprecedented opportunities for innovation and efficiency.",
                "Climate change represents one of the most pressing challenges of our time, requiring immediate action from governments, corporations, and individuals worldwide to mitigate its devastating effects.",
                "The rapid advancement of technology has fundamentally transformed how we communicate, work, and live, creating both opportunities and challenges for society in the digital age.",
                "Sustainable energy solutions are becoming increasingly important as we seek to reduce our carbon footprint and transition to renewable sources of power for a greener future.",
                "The global economy continues to evolve with emerging markets playing a crucial role in shaping international trade, investment patterns, and economic growth worldwide."
            ],
            hard: [
                "The juxtaposition of quantum mechanics and classical physics presents fascinating paradoxes that challenge our fundamental understanding of reality, requiring sophisticated mathematical frameworks to reconcile apparent contradictions.",
                "Epistemological considerations in artificial intelligence research necessitate rigorous examination of knowledge representation, learning algorithms, and the philosophical implications of machine consciousness and autonomous decision-making.",
                "The intricate interplay between socioeconomic factors, cultural dynamics, and technological innovation creates complex feedback loops that influence policy formulation, resource allocation, and societal transformation.",
                "Metamorphic processes in geological formations demonstrate the remarkable capacity of Earth's crust to undergo profound structural changes through heat, pressure, and chemical reactions over geological timescales.",
                "The synthesis of interdisciplinary research methodologies enables comprehensive analysis of multifaceted phenomena, fostering innovative approaches to problem-solving and advancing human knowledge across diverse domains."
            ]
        };
        
        this.initializeEventListeners();
        this.updateDisplay();
    }
    
    initializeEventListeners() {
        // Time selection buttons
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.testDuration = parseInt(e.target.dataset.time);
                this.updateDisplay();
            });
        });
        
        // Difficulty selection buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.difficulty = e.target.dataset.difficulty;
                this.loadText();
            });
        });
        
        // Start button
        document.getElementById('startBtn').addEventListener('click', () => {
            this.startTest();
        });
        
        // Restart button
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restartTest();
        });
        
        // Typing input
        document.getElementById('typingInput').addEventListener('input', (e) => {
            this.handleInput(e.target.value);
        });
        
        // Prevent default behavior for certain keys
        document.getElementById('typingInput').addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !this.isTestActive) {
                e.preventDefault();
            }
        });
    }
    
    loadText() {
        const samples = this.textSamples[this.difficulty];
        const randomText = samples[Math.floor(Math.random() * samples.length)];
        this.words = randomText.split(' ').map(word => word + ' ');
        this.displayText();
    }
    
    displayText() {
        const textDisplay = document.getElementById('textDisplay');
        textDisplay.innerHTML = '';
        
        this.words.forEach((word, index) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'word';
            wordSpan.dataset.word = index;
            wordSpan.textContent = word;
            textDisplay.appendChild(wordSpan);
        });
        
        // Highlight first word
        if (this.words.length > 0) {
            document.querySelector('.word[data-word="0"]').classList.add('current');
        }
    }
    
    startTest() {
        this.isTestActive = true;
        this.startTime = Date.now();
        this.timeRemaining = this.testDuration;
        this.currentWordIndex = 0;
        this.currentCharIndex = 0;
        this.userInput = '';
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.totalKeystrokes = 0;
        
        // Show typing area, hide config
        document.getElementById('testConfig').style.display = 'none';
        document.getElementById('typingArea').style.display = 'block';
        document.getElementById('results').style.display = 'none';
        
        // Focus input
        document.getElementById('typingInput').focus();
        
        // Start timer
        this.startTimer();
        
        // Load text if not already loaded
        if (this.words.length === 0) {
            this.loadText();
        }
        
        this.updateDisplay();
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateDisplay();
            
            if (this.timeRemaining <= 0) {
                this.endTest();
            }
        }, 1000);
    }
    
    handleInput(input) {
        if (!this.isTestActive) return;
        
        this.totalKeystrokes++;
        this.userInput = input;
        
        // Get current word
        const currentWord = this.words[this.currentWordIndex];
        if (!currentWord) return;
        
        // Check if user has typed the complete word
        if (input === currentWord.trim()) {
            this.markWordCorrect();
            this.moveToNextWord();
        } else if (input.length > currentWord.trim().length) {
            this.markWordIncorrect();
        } else {
            this.updateCurrentWordDisplay(input);
        }
        
        this.updateDisplay();
    }
    
    updateCurrentWordDisplay(input) {
        const currentWord = this.words[this.currentWordIndex];
        const wordElement = document.querySelector(`.word[data-word="${this.currentWordIndex}"]`);
        
        if (!wordElement || !currentWord) return;
        
        // Reset word classes
        wordElement.className = 'word';
        
        // Check each character
        let isCorrect = true;
        for (let i = 0; i < input.length; i++) {
            if (input[i] !== currentWord[i]) {
                isCorrect = false;
                break;
            }
        }
        
        if (isCorrect) {
            wordElement.classList.add('correct');
        } else {
            wordElement.classList.add('incorrect');
        }
    }
    
    markWordCorrect() {
        const wordElement = document.querySelector(`.word[data-word="${this.currentWordIndex}"]`);
        if (wordElement) {
            wordElement.className = 'word correct';
        }
        this.correctChars += this.words[this.currentWordIndex].length;
    }
    
    markWordIncorrect() {
        const wordElement = document.querySelector(`.word[data-word="${this.currentWordIndex}"]`);
        if (wordElement) {
            wordElement.className = 'word incorrect';
        }
        this.incorrectChars += this.words[this.currentWordIndex].length;
    }
    
    moveToNextWord() {
        // Clear current word highlight
        const currentWordElement = document.querySelector(`.word[data-word="${this.currentWordIndex}"]`);
        if (currentWordElement) {
            currentWordElement.classList.remove('current');
        }
        
        // Move to next word
        this.currentWordIndex++;
        this.userInput = '';
        document.getElementById('typingInput').value = '';
        
        // Highlight next word
        const nextWordElement = document.querySelector(`.word[data-word="${this.currentWordIndex}"]`);
        if (nextWordElement) {
            nextWordElement.classList.add('current');
        }
        
        // Update progress
        this.updateProgress();
    }
    
    updateProgress() {
        const progress = (this.currentWordIndex / this.words.length) * 100;
        document.getElementById('progressFill').style.width = `${Math.min(progress, 100)}%`;
    }
    
    endTest() {
        this.isTestActive = false;
        this.endTime = Date.now();
        clearInterval(this.timer);
        
        // Calculate final statistics
        this.calculateResults();
        
        // Show results
        document.getElementById('typingArea').style.display = 'none';
        document.getElementById('results').style.display = 'block';
        document.getElementById('results').classList.add('fade-in');
        
        // Clear input
        document.getElementById('typingInput').value = '';
    }
    
    calculateResults() {
        const timeElapsed = this.testDuration - this.timeRemaining;
        const totalChars = this.correctChars + this.incorrectChars;
        const accuracy = totalChars > 0 ? (this.correctChars / totalChars) * 100 : 100;
        const wpm = timeElapsed > 0 ? (this.correctChars / 5) / (timeElapsed / 60) : 0;
        const cpm = timeElapsed > 0 ? (this.correctChars / timeElapsed) * 60 : 0;
        
        // Update result displays
        document.getElementById('finalWpm').textContent = Math.round(wpm);
        document.getElementById('finalAccuracy').textContent = Math.round(accuracy) + '%';
        document.getElementById('finalKeystrokes').textContent = this.totalKeystrokes;
        document.getElementById('finalTime').textContent = timeElapsed + 's';
        document.getElementById('correctChars').textContent = this.correctChars;
        document.getElementById('incorrectChars').textContent = this.incorrectChars;
        document.getElementById('cpm').textContent = Math.round(cpm);
        document.getElementById('wordsCompleted').textContent = this.currentWordIndex;
    }
    
    updateDisplay() {
        if (this.isTestActive) {
            // Calculate current WPM and accuracy
            const timeElapsed = this.testDuration - this.timeRemaining;
            const totalChars = this.correctChars + this.incorrectChars;
            const accuracy = totalChars > 0 ? (this.correctChars / totalChars) * 100 : 100;
            const wpm = timeElapsed > 0 ? (this.correctChars / 5) / (timeElapsed / 60) : 0;
            
            // Update header stats
            document.getElementById('wpm').textContent = Math.round(wpm);
            document.getElementById('accuracy').textContent = Math.round(accuracy) + '%';
            document.getElementById('timer').textContent = this.timeRemaining + 's';
        } else {
            // Reset header stats
            document.getElementById('wpm').textContent = '0';
            document.getElementById('accuracy').textContent = '100%';
            document.getElementById('timer').textContent = this.testDuration + 's';
        }
    }
    
    restartTest() {
        this.isTestActive = false;
        clearInterval(this.timer);
        
        // Reset all values
        this.currentWordIndex = 0;
        this.currentCharIndex = 0;
        this.userInput = '';
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.totalKeystrokes = 0;
        this.timeRemaining = this.testDuration;
        
        // Show config, hide other sections
        document.getElementById('testConfig').style.display = 'block';
        document.getElementById('typingArea').style.display = 'none';
        document.getElementById('results').style.display = 'none';
        
        // Reset progress bar
        document.getElementById('progressFill').style.width = '0%';
        
        // Clear input
        document.getElementById('typingInput').value = '';
        
        // Load new text
        this.loadText();
        
        this.updateDisplay();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const typingTest = new TypingSpeedTest();
    
    // Add some additional features
    addKeyboardShortcuts();
    addVisualEffects();
});

// Keyboard shortcuts
function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to start test
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            const startBtn = document.getElementById('startBtn');
            if (startBtn && startBtn.offsetParent !== null) {
                startBtn.click();
            }
        }
        
        // Escape to restart
        if (e.key === 'Escape') {
            const restartBtn = document.getElementById('restartBtn');
            if (restartBtn && restartBtn.offsetParent !== null) {
                restartBtn.click();
            }
        }
    });
}

// Visual effects and animations
function addVisualEffects() {
    // Add typing sound effect (optional)
    const typingInput = document.getElementById('typingInput');
    
    typingInput.addEventListener('keydown', (e) => {
        // Add visual feedback for key presses
        typingInput.style.transform = 'scale(0.98)';
        setTimeout(() => {
            typingInput.style.transform = 'scale(1)';
        }, 100);
    });
    
    // Add hover effects to buttons
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0)';
        });
    });
    
    // Add loading animation for text generation
    const originalLoadText = TypingSpeedTest.prototype.loadText;
    TypingSpeedTest.prototype.loadText = function() {
        const textDisplay = document.getElementById('textDisplay');
        textDisplay.innerHTML = '<span class="loading"></span> Loading text...';
        
        setTimeout(() => {
            originalLoadText.call(this);
        }, 500);
    };
}

// Add performance monitoring
function addPerformanceMonitoring() {
    let startTime = performance.now();
    
    window.addEventListener('load', () => {
        const loadTime = performance.now() - startTime;
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    });
}

// Initialize performance monitoring
addPerformanceMonitoring();
