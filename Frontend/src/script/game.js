// ==================== STORY GAME - Version Finale ====================

let playerHP = 100;
let maxPlayerHP = 100;
let enemyHP = 100;
let maxEnemyHP = 100;

let currentChapter = 1;
let isPlayerTurn = true;
let isBlocking = false;
let gameOver = false;
let victories = 0;
let deaths = 0;

let difficulty = 'casual';

// DOM
const storyContainer = document.getElementById('story-container');
const storyText = document.getElementById('story-text');
const combatNav = document.getElementById('combat-nav');
const logEl = document.getElementById('log');

const idle = document.getElementById('idle');
const attackPose = document.getElementById('attack-pose');
const blockPose = document.getElementById('block-pose');
const healPose = document.getElementById('heal-pose');

const playerHpBar = document.getElementById('player-hp-bar');
const enemyHpBar = document.getElementById('enemy-hp-bar');
const enemySprite = document.getElementById('enemy-sprite');

// Enemies data
const enemies = [
    { name: "Slime", hp: 80, dmg: 15, sprite: "src/pictures/Slime-Idle.gif" },           // Chap 1
    { name: "Gobelin", hp: 110, dmg: 22, sprite: "src/pictures/Gobelin.gif" },          // Chap 2 (crée l'image si besoin)
    { name: "Dragon Noir", hp: 220, dmg: 35, sprite: "src/pictures/Dragon.gif" }        // Boss Final
];

let currentEnemy = enemies[0];

// Load progress
function loadProgress() {
    const saved = localStorage.getItem('storyGameProgress');
    if (saved) {
        const data = JSON.parse(saved);
        victories = data.victories || 0;
        deaths = data.deaths || 0;
        currentChapter = data.chapter || 1;
    }
}

function saveProgress() {
    localStorage.setItem('storyGameProgress', JSON.stringify({
        chapter: currentChapter,
        victories,
        deaths
    }));
}

// Update HP
function updateHP() {
    const pPercent = Math.max(0, (playerHP / maxPlayerHP) * 100);
    playerHpBar.style.width = pPercent + '%';
    playerHpBar.textContent = `${Math.floor(playerHP)}/${maxPlayerHP}`;

    const ePercent = Math.max(0, (enemyHP / maxEnemyHP) * 100);
    enemyHpBar.style.width = ePercent + '%';
    enemyHpBar.textContent = `${Math.floor(enemyHP)}/${maxEnemyHP}`;
}

// Log message
function showLog(msg, color = "text-amber-300") {
    logEl.textContent = msg;
    logEl.className = `absolute top-28 left-1/2 -translate-x-1/2 bg-black/90 ${color} p-5 rounded-2xl max-w-lg text-center text-xl shadow-2xl`;
    logEl.classList.remove('hidden');
    setTimeout(() => logEl.classList.add('hidden'), 2800);
}

// Change enemy
function changeEnemy(index) {
    currentEnemy = enemies[index];
    maxEnemyHP = currentEnemy.hp;
    enemyHP = maxEnemyHP;
    enemySprite.src = currentEnemy.sprite;
    updateHP();
    showLog(`Un ${currentEnemy.name} apparaît !`, "text-red-400");
}

// Story texts per chapter
const chapters = [
    [], // index 0 unused
    [ // Chapitre 1
        "Vous êtes Guy, jeune aventurier de Stonia.",
        "Votre quête : libérer le royaume de la malédiction.",
        "Un Slime visqueux vous barre la route !"
    ],
    [ // Chapitre 2
        "Après avoir vaincu le slime, vous continuez votre chemin.",
        "Un gobelin sournois surgit des buissons !"
    ],
    [ // Chapitre 3 - Boss
        "Vous arrivez enfin au château en ruines...",
        "Un Dragon Noir légendaire garde la source de la malédiction !",
        "C'est le combat final..."
    ]
];

let currentStoryIndex = 0;
let inStoryPhase = true;

function advanceStory() {
    if (!inStoryPhase) return;

    const chapterTexts = chapters[currentChapter];
    if (currentStoryIndex < chapterTexts.length - 1) {
        currentStoryIndex++;
        storyText.classList.add('fade-out');
        setTimeout(() => {
            storyText.textContent = chapterTexts[currentStoryIndex];
            storyText.classList.remove('fade-out');
        }, 350);
    } else {
        // Start combat
        inStoryPhase = false;
        storyContainer.classList.add('hidden');
        combatNav.classList.remove('hidden');
        showLog("Le combat commence !", "text-yellow-300");
        updateHP();
        isPlayerTurn = true;
    }
}

// Player actions
function playerAttack() {
    if (!isPlayerTurn || gameOver) return;
    isPlayerTurn = false;

    idle.classList.add('hidden');
    attackPose.classList.remove('hidden');

    setTimeout(() => {
        idle.classList.remove('hidden');
        attackPose.classList.add('hidden');

        const dmg = 28 + Math.random() * 12 | 0;
        enemyHP -= dmg;
        updateHP();
        showLog(`Vous infligez ${dmg} dégâts !`, "text-green-400");

        if (enemyHP <= 0) {
            victory();
        } else {
            setTimeout(enemyTurn, 700);
        }
    }, 420);
}

function playerBlock() {
    if (!isPlayerTurn || gameOver) return;
    isPlayerTurn = false;

    idle.classList.add('hidden');
    blockPose.classList.remove('hidden');

    setTimeout(() => {
        idle.classList.remove('hidden');
        blockPose.classList.add('hidden');
        isBlocking = true;
        showLog("Vous vous mettez en position défensive !", "text-blue-400");
        setTimeout(enemyTurn, 650);
    }, 550);
}

function playerHeal() {
    if (!isPlayerTurn || gameOver) return;
    isPlayerTurn = false;

    idle.classList.add('hidden');
    healPose.classList.remove('hidden');

    setTimeout(() => {
        idle.classList.remove('hidden');
        healPose.classList.add('hidden');

        const heal = 35 + Math.random() * 18 | 0;
        playerHP = Math.min(maxPlayerHP, playerHP + heal);
        updateHP();
        showLog(`Vous récupérez ${heal} PV`, "text-green-400");
        setTimeout(enemyTurn, 800);
    }, 950);
}

function enemyTurn() {
    if (gameOver) return;

    let dmg = currentEnemy.dmg + (Math.random() * 12 | 0);

    if (isBlocking) {
        dmg = Math.floor(dmg * 0.35);
        showLog("Vous bloquez parfaitement l'attaque !", "text-blue-400");
        isBlocking = false;
    } else {
        showLog(`${currentEnemy.name} vous inflige ${dmg} dégâts !`, "text-red-400");
    }

    playerHP -= dmg;
    updateHP();

    if (playerHP <= 0) {
        defeat();
    } else {
        isPlayerTurn = true;
    }
}

function victory() {
    gameOver = true;
    victories++;
    showLog(`Victoire ! Vous avez terrassé le ${currentEnemy.name} !`, "text-green-400");

    setTimeout(() => {
        if (currentChapter < 3) {
            currentChapter++;
            saveProgress();
            showLog(`Chapitre ${currentChapter} débloqué !`, "text-yellow-300");
            resetForNextChapter();
        } else {
            showLog("🎉 FÉLICITATIONS ! Vous avez sauvé le royaume de Stonia !", "text-yellow-300");
        }
    }, 2200);
}

function defeat() {
    gameOver = true;
    deaths++;
    saveProgress();
    showLog("Vous avez été vaincu...", "text-red-500");
}

function resetForNextChapter() {
    playerHP = maxPlayerHP;
    currentStoryIndex = 0;
    inStoryPhase = true;
    gameOver = false;

    storyContainer.classList.remove('hidden');
    combatNav.classList.add('hidden');
    storyText.textContent = chapters[currentChapter][0];
    changeEnemy(currentChapter - 1);
}

// Init
loadProgress();
changeEnemy(currentChapter - 1);
storyText.textContent = chapters[currentChapter][0];

storyContainer.addEventListener('click', advanceStory);

document.getElementById('attaque').addEventListener('click', playerAttack);
document.getElementById('bloque').addEventListener('click', playerBlock);
document.getElementById('soin').addEventListener('click', playerHeal);

// Keyboard
document.addEventListener('keydown', e => {
    if (gameOver || !isPlayerTurn) return;
    if (e.key.toLowerCase() === 'a') playerAttack();
    if (e.key.toLowerCase() === 'b') playerBlock();
    if (e.key.toLowerCase() === 'h') playerHeal();
});

updateHP();