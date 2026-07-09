// Game variables configuration
let currentRound = 1;
let totalRounds = 3;
let isSinging = false;
let visualizerInterval;
let playerName = "You (Player)";

const playlist = [
    { title: "Bohemian Rhapsody - Queen", lyrics: "Is this the real life? Is this just fantasy?" },
    { title: "Stayin' Alive - Bee Gees", lyrics: "Ah, ha, ha, ha, stayin' alive, stayin' alive!" },
    { title: "Don't Stop Believin' - Journey", lyrics: "Just a small-town girl, livin' in a lonely world..." }
];

let leaderboardData = [
    { name: "VocalQueen👑", points: 1550, isUser: false },
    { name: "KaraokeKing🕺", points: 1420, isUser: false },
    { name: "You (Player)", points: 1200, isUser: true },
    { name: "MelodyMaker🎵", points: 1150, isUser: false },
    { name: "NoteDeaf❌", points: 900, isUser: false }
];

// Structural dynamic assignment of audio spectrum visual bars
const visualizer = document.getElementById('visualizer');
for (let i = 0; i < 35; i++) {
    const bar = document.createElement('div');
    bar.classList.add('bar');
    visualizer.appendChild(bar);
}

function updateLeaderboard() {
    // Dynamically look up client index updates
    let userObj = leaderboardData.find(p => p.isUser);
    userObj.name = playerName;

    leaderboardData.sort((a, b) => b.points - a.points);
    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = '';

    leaderboardData.forEach((player, index) => {
        const row = document.createElement('tr');
        row.classList.add('player-row');
        if (player.isUser) {
            row.classList.add('current-player');
            row.setAttribute('onclick', 'changeName()');
        }

        row.innerHTML = `
            <td>#${index + 1}</td>
            <td>${player.name}</td>
            <td>${player.points} XP</td>
        `;
        tbody.appendChild(row);
    });

    // Check points milestone upgrades
    const leagueBadge = document.getElementById('user-league');
    if (userObj.points >= 1600) {
        leagueBadge.innerText = "🏆 RANK: GOLD LEAGUE I";
        leagueBadge.style.background = "linear-gradient(135deg, #ffd700, #ffa500)";
        leagueBadge.style.color = "#000";
        unlockAward('award-goldmic');
    } else if (userObj.points >= 1350) {
        leagueBadge.innerText = "🥈 RANK: SILVER LEAGUE III";
        leagueBadge.style.background = "linear-gradient(135deg, #c0c0c0, #708090)";
        leagueBadge.style.color = "#000";
        unlockAward('award-rising');
    } else {
        leagueBadge.innerText = "🥉 RANK: BRONZE LEAGUE V";
        leagueBadge.style.background = "linear-gradient(135deg, #cd7f32, #8b4513)";
        leagueBadge.style.color = "#fff";
    }
}

function changeName() {
    let newName = prompt("Enter your custom Singer name ✨:", playerName);
    if (newName && newName.trim() !== "") {
        playerName = newName.trim();
        updateLeaderboard();
    }
}

function toggleGuide(show) {
    document.getElementById('guide-modal').style.display = show ? 'block' : 'none';
}

function startSinging() {
    isSinging = true;
    document.getElementById('btn-start').disabled = true;
    document.getElementById('btn-submit').disabled = false;
    document.getElementById('viz-text').style.display = 'none';

    const bars = document.querySelectorAll('.bar');
    visualizerInterval = setInterval(() => {
        bars.forEach(bar => {
            const randomHeight = Math.floor(Math.random() * 105) + 5;
            bar.style.height = `${randomHeight}px`;
        });
    }, 100);
}

function unlockAward(id) {
    const awardNode = document.getElementById(id);
    if(awardNode && awardNode.classList.contains('locked')) {
        awardNode.classList.remove('locked');
        awardNode.classList.add('unlocked');
    }
}

function submitPerformance() {
    clearInterval(visualizerInterval);
    isSinging = false;
    
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => bar.style.height = '12px');
    document.getElementById('viz-text').style.display = 'block';
    document.getElementById('viz-text').innerText = "🎛️ Evaluating Pitch Frequencies...";

    const score = Math.floor(Math.random() * 31) + 70; // 70-100 range
    const pointsEarned = score * 2;

    const user = leaderboardData.find(p => p.isUser);
    user.points += pointsEarned;

    leaderboardData.forEach(p => {
        if(!p.isUser) p.points += Math.floor(Math.random() * 120) + 60;
    });

    let awardAlertText = "";
    if (score >= 93) {
        unlockAward('award-perfect');
        awardAlertText = "🎖️ Bonus Award Unlocked: PITCH PERFECT! 🌟";
    }

    setTimeout(() => {
        document.getElementById('popup-title').innerText = `🎯 Pitch Accuracy: ${score}%!`;
        document.getElementById('popup-text').innerText = `Nice vocals! You pocketed +${pointsEarned} XP towards league progression standings.`;
        document.getElementById('popup-award-alert').innerText = awardAlertText;
        document.getElementById('score-popup-overlay').style.display = 'block';
        updateLeaderboard();
    }, 1000);
}

function closePopup() {
    document.getElementById('score-popup-overlay').style.display = 'none';
    document.getElementById('btn-start').disabled = false;
    document.getElementById('btn-submit').disabled = true;
    document.getElementById('viz-text').innerText = "🎤 Press \"Start Singing\" to Mic Up";

    if (currentRound < totalRounds) {
        currentRound++;
        document.getElementById('current-round').innerText = `${currentRound}/${totalRounds}`;
        
        const nextSong = playlist[currentRound - 1];
        document.getElementById('song-title').innerText = nextSong.title;
        document.getElementById('lyrics').innerText = `"${nextSong.lyrics}"`;
    } else {
        alert("🎤 Season Battle Complete! Check out your final tier ranking position on the Leaderboard.");
        currentRound = 1;
        document.getElementById('current-round').innerText = `${currentRound}/${totalRounds}`;
    }
}

// Initial programmatic update call on render sequence
updateLeaderboard();