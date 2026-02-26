/**
 * Fortune Cookie - Digital Fortune Teller
 * 100+ fortunes, lucky numbers, Chinese phrases, and more!
 */

// Fortune database - 100+ fortunes
const fortunes = [
    // Wisdom & Life
    "A journey of a thousand miles begins with a single step.",
    "The best time to plant a tree was 20 years ago. The second best time is now.",
    "Your future is as bright as your faith.",
    "The only way to do great work is to love what you do.",
    "Believe you can and you're halfway there.",
    "Every moment is a fresh beginning.",
    "Change your thoughts and you change your world.",
    "Happiness depends upon ourselves.",
    "Turn your wounds into wisdom.",
    "The unexamined life is not worth living.",
    "Wherever you go, go with all your heart.",
    "What we think, we become.",
    "Act as if what you do makes a difference. It does.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The only impossible journey is the one you never begin.",
    "Life is what happens when you're busy making other plans.",
    "Get busy living or get busy dying.",
    "You only live once, but if you do it right, once is enough.",
    "The purpose of our lives is to be happy.",
    "Life is really simple, but we insist on making it complicated.",
    
    // Love & Relationships
    "Love is composed of a single soul inhabiting two bodies.",
    "The best thing to hold onto in life is each other.",
    "You are loved more than you know.",
    "A friend is someone who knows all about you and still loves you.",
    "The greatest happiness of life is the conviction that we are loved.",
    "Love all, trust a few, do wrong to none.",
    "Being deeply loved by someone gives you strength.",
    "There is only one happiness in this life, to love and be loved.",
    "The giving of love is an education in itself.",
    "Love recognizes no barriers.",
    "We are most alive when we're in love.",
    "Love is a friendship set to music.",
    "To love and be loved is to feel the sun from both sides.",
    "The best proof of love is trust.",
    "Love is when the other person's happiness is more important than your own.",
    
    // Success & Career
    "Your hard work will pay off very soon.",
    "A promotion is in your near future.",
    "Your talents will be recognized and suitably rewarded.",
    "The only place where success comes before work is in the dictionary.",
    "Don't watch the clock; do what it does. Keep going.",
    "The secret of success is to do the common thing uncommonly well.",
    "I find that the harder I work, the more luck I seem to have.",
    "Success usually comes to those who are too busy to be looking for it.",
    "Don't be afraid to give up the good to go for the great.",
    "I never dreamed about success, I worked for it.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "Do not wait for opportunity. Create it.",
    "Success is walking from failure to failure with no loss of enthusiasm.",
    "The way to get started is to quit talking and begin doing.",
    "If you really look closely, most overnight successes took a long time.",
    
    // Luck & Opportunity
    "Good news will come to you from far away.",
    "A pleasant surprise is waiting for you.",
    "Your luck will change for the better very soon.",
    "Fortune favors the bold.",
    "An unexpected windfall is coming your way.",
    "You will soon witness a miracle.",
    "A golden opportunity lies ahead.",
    "Your lucky star is shining brightly.",
    "Chance favors the prepared mind.",
    "Luck is what happens when preparation meets opportunity.",
    "You are destined for great things.",
    "A surprise visitor will bring good tidings.",
    "Your persistence will pay off handsomely.",
    "A financial investment will yield unexpected returns.",
    "Lady Luck is on your side today.",
    
    // Health & Wellness
    "Take care of your body. It's the only place you have to live.",
    "Health is the greatest wealth.",
    "A healthy outside starts from the inside.",
    "Your body hears everything your mind says. Stay positive.",
    "Rest is as important as work.",
    "Small steps every day lead to big changes.",
    "Your energy is contagious. Use it wisely.",
    "Breathe deeply and trust the process.",
    "Self-care is not selfish. You cannot serve from an empty vessel.",
    "A good laugh and a long sleep are the best cures.",
    "An ounce of prevention is worth a pound of cure.",
    "Your health is an investment, not an expense.",
    "Listen to your body. It whispers before it screams.",
    "Wellness is the complete integration of body, mind, and spirit.",
    "The greatest wealth is health.",
    
    // Creativity & Inspiration
    "Creativity is intelligence having fun.",
    "Your imagination is your preview of life's coming attractions.",
    "Don't think. Thinking is the enemy of creativity.",
    "Creativity takes courage.",
    "To live a creative life, we must lose our fear of being wrong.",
    "You can't use up creativity. The more you use, the more you have.",
    "Every artist was first an amateur.",
    "Creativity is contagious. Pass it on.",
    "The chief enemy of creativity is good sense.",
    "You are more creative than you realize.",
    "Your next big idea is just around the corner.",
    "Innovation distinguishes between a leader and a follower.",
    "Think outside the box. Then realize there is no box.",
    "Your unique perspective is your superpower.",
    "Dare to dream big. The world needs your ideas.",
    
    // Chinese Philosophy Inspired
    "When the winds of change blow, some build walls while others build windmills.",
    "The man who moves a mountain begins by carrying away small stones.",
    "He who conquers himself is the mightiest warrior.",
    "A gem cannot be polished without friction, nor a man perfected without trials.",
    "Patience is not the ability to wait, but the ability to keep a good attitude while waiting.",
    "Silence is a source of great strength.",
    "The wise man does not lay up his own treasures.",
    "Nature does not hurry, yet everything is accomplished.",
    "To know the road ahead, ask those coming back.",
    "A bird does not sing because it has an answer. It sings because it has a song.",
    "The best fighter is never angry.",
    "Care about what other people think and you will always be their prisoner.",
    "The journey of a thousand miles begins with a single step.",
    "He who knows all the answers has not been asked all the questions.",
    "When I let go of what I am, I become what I might be.",
    
    // Fun & Lighthearted
    "You will soon discover a new favorite food.",
    "A mysterious stranger will bring you joy.",
    "Your pet misses you and thinks of you often.",
    "You will find something you lost very soon.",
    "A dream you have will come true.",
    "You will travel to a place you've never been before.",
    "Someone is thinking of you right now.",
    "You will receive a compliment from a stranger.",
    "A small gesture will make someone's day.",
    "You will laugh until you cry very soon.",
    "Your favorite song will play on the radio at the perfect moment.",
    "You will make a new friend in an unexpected place.",
    "A childhood memory will bring you unexpected joy.",
    "You will soon master a new skill.",
    "Your smile lights up more rooms than you know."
];

// Chinese phrases database
const chinesePhrases = [
    { chinese: "好运", pinyin: "hǎo yùn", meaning: "Good luck" },
    { chinese: "幸福", pinyin: "xìng fú", meaning: "Happiness" },
    { chinese: "成功", pinyin: "chéng gōng", meaning: "Success" },
    { chinese: "爱", pinyin: "ài", meaning: "Love" },
    { chinese: "财富", pinyin: "cái fù", meaning: "Wealth" },
    { chinese: "健康", pinyin: "jiàn kāng", meaning: "Health" },
    { chinese: "友谊", pinyin: "yǒu yì", meaning: "Friendship" },
    { chinese: "和平", pinyin: "hé píng", meaning: "Peace" },
    { chinese: "智慧", pinyin: "zhì huì", meaning: "Wisdom" },
    { chinese: "勇气", pinyin: "yǒng qì", meaning: "Courage" },
    { chinese: "梦想", pinyin: "mèng xiǎng", meaning: "Dream" },
    { chinese: "希望", pinyin: "xī wàng", meaning: "Hope" },
    { chinese: "快乐", pinyin: "kuài lè", meaning: "Joy" },
    { chinese: "长寿", pinyin: "cháng shòu", meaning: "Longevity" },
    { chinese: "繁荣", pinyin: "fán róng", meaning: "Prosperity" },
    { chinese: "和谐", pinyin: "hé xié", meaning: "Harmony" },
    { chinese: "感恩", pinyin: "gǎn ēn", meaning: "Gratitude" },
    { chinese: "坚持", pinyin: "jiān chí", meaning: "Perseverance" },
    { chinese: "善良", pinyin: "shàn liáng", meaning: "Kindness" },
    { chinese: "信任", pinyin: "xìn rèn", meaning: "Trust" },
    { chinese: "机遇", pinyin: "jī yù", meaning: "Opportunity" },
    { chinese: "缘分", pinyin: "yuán fèn", meaning: "Fate/Destiny" },
    { chinese: "奋斗", pinyin: "fèn dòu", meaning: "Strive/Struggle" },
    { chinese: "创新", pinyin: "chuàng xīn", meaning: "Innovation" },
    { chinese: "平衡", pinyin: "píng héng", meaning: "Balance" }
];

// State
let currentFortune = null;
let currentLuckyNumbers = null;
let currentChinesePhrase = null;
let isCracked = false;

/**
 * Generate 6 lucky numbers between 1-99
 */
function generateLuckyNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 99) + 1);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

/**
 * Get random fortune
 */
function getRandomFortune() {
    return fortunes[Math.floor(Math.random() * fortunes.length)];
}

/**
 * Get random Chinese phrase
 */
function getRandomChinesePhrase() {
    return chinesePhrases[Math.floor(Math.random() * chinesePhrases.length)];
}

/**
 * Create crumb particles
 */
function createCrumbs() {
    const crumbsContainer = document.getElementById('crumbs');
    crumbsContainer.innerHTML = '';
    
    for (let i = 0; i < 15; i++) {
        const crumb = document.createElement('div');
        crumb.className = 'crumb';
        crumb.style.left = `${50 + (Math.random() - 0.5) * 60}%`;
        crumb.style.top = `${50 + (Math.random() - 0.5) * 40}%`;
        crumb.style.animation = `crumb-fall ${0.5 + Math.random() * 0.5}s ease-out forwards`;
        crumb.style.animationDelay = `${Math.random() * 0.2}s`;
        crumbsContainer.appendChild(crumb);
    }
}

/**
 * Create confetti effect
 */
function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#FFD700', '#C41E3A', '#FFF8DC', '#D4A574', '#28a745', '#1877F2'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = `${Math.random() * 2}s`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        container.appendChild(confetti);
    }
    
    // Clean up confetti after animation
    setTimeout(() => {
        container.innerHTML = '';
    }, 4000);
}

/**
 * Crack the cookie!
 */
function crackCookie() {
    if (isCracked) return;
    
    const cookie = document.getElementById('cookie');
    const crackBtn = document.getElementById('crackBtn');
    const newCookieBtn = document.getElementById('newCookieBtn');
    const fortuneDisplay = document.getElementById('fortuneDisplay');
    
    // Generate fortune data
    currentFortune = getRandomFortune();
    currentLuckyNumbers = generateLuckyNumbers();
    currentChinesePhrase = getRandomChinesePhrase();
    
    // Add shake animation
    cookie.classList.add('shaking');
    
    setTimeout(() => {
        // Remove shake, add crack
        cookie.classList.remove('shaking');
        cookie.classList.add('cracked');
        
        // Create crumbs
        createCrumbs();
        
        // Create confetti
        createConfetti();
        
        // Update fortune paper
        document.getElementById('fortuneText').textContent = currentFortune;
        document.getElementById('luckyNumbers').textContent = 
            `Lucky Numbers: ${currentLuckyNumbers.join(', ')}`;
        
        // Update display
        document.getElementById('fortuneMessage').textContent = currentFortune;
        document.getElementById('displayLuckyNumbers').textContent = currentLuckyNumbers.join(' • ');
        
        // Update Chinese phrase
        document.getElementById('chineseText').textContent = currentChinesePhrase.chinese;
        document.getElementById('pinyinText').textContent = currentChinesePhrase.pinyin;
        document.getElementById('englishMeaning').textContent = currentChinesePhrase.meaning;
        
        // Show fortune display with delay
        setTimeout(() => {
            fortuneDisplay.classList.remove('hidden');
            fortuneDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 600);
        
        // Swap buttons
        crackBtn.classList.add('hidden');
        newCookieBtn.classList.remove('hidden');
        
        isCracked = true;
    }, 500);
}

/**
 * Reset for a new cookie
 */
function resetCookie() {
    const cookie = document.getElementById('cookie');
    const crackBtn = document.getElementById('crackBtn');
    const newCookieBtn = document.getElementById('newCookieBtn');
    const fortuneDisplay = document.getElementById('fortuneDisplay');
    const crumbsContainer = document.getElementById('crumbs');
    
    // Hide fortune display
    fortuneDisplay.classList.add('hidden');
    
    // Reset cookie
    cookie.classList.remove('cracked');
    
    // Clear crumbs
    crumbsContainer.innerHTML = '';
    
    // Swap buttons
    newCookieBtn.classList.add('hidden');
    crackBtn.classList.remove('hidden');
    
    // Reset state
    isCracked = false;
    currentFortune = null;
    currentLuckyNumbers = null;
    currentChinesePhrase = null;
}

/**
 * Share fortune using Web Share API
 */
async function shareFortune() {
    if (!currentFortune) return;
    
    const shareText = `🥠 My Fortune Cookie Says:\n\n"${currentFortune}"\n\n🎲 Lucky Numbers: ${currentLuckyNumbers.join(', ')}\n\n🐉 Chinese Phrase: ${currentChinesePhrase.chinese} (${currentChinesePhrase.pinyin}) - ${currentChinesePhrase.meaning}\n\nGet your fortune at Fortune Cookie!`;
    
    if (navigator.share) {
        try {
            await navigator.share({
                title: '🥠 My Fortune Cookie',
                text: shareText
            });
        } catch (err) {
            console.log('Share cancelled');
        }
    } else {
        // Fallback - copy to clipboard
        copyFortune();
        alert('Fortune copied to clipboard! You can now paste and share it.');
    }
}

/**
 * Copy fortune to clipboard
 */
async function copyFortune() {
    if (!currentFortune) return;
    
    const shareText = `🥠 My Fortune Cookie Says:\n\n"${currentFortune}"\n\n🎲 Lucky Numbers: ${currentLuckyNumbers.join(', ')}\n\n🐉 Chinese Phrase: ${currentChinesePhrase.chinese} (${currentChinesePhrase.pinyin}) - ${currentChinesePhrase.meaning}`;
    
    try {
        await navigator.clipboard.writeText(shareText);
        
        // Show feedback
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '✅ Copied!';
        btn.style.background = '#1e7e34';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        alert('Fortune copied to clipboard!');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    console.log('🥠 Fortune Cookie loaded! Click to crack your fortune.');
});
