const STORAGE_KEY = 'visionlab_demo_v3';

const SIGN_PRESETS = {
    thankyou: {
        title: '“Thank You”',
        gloss: 'THANK-YOU',
        subtitle: 'American Sign Language (ASL) • Courtesy',
        confidence: 96,
        speech: 'Thank you',
        emoji: '🤚',
        animClass: 'outward',
        cue: 'Chin → Outward',
        steps: [
            '1. Touch the fingertips of an open, flat hand near the chin or mouth.',
            '2. Move the hand smoothly outward and slightly downward toward the listener.'
        ],
        summary: 'Chin-to-outward flat hand'
    },
    hello: {
        title: '“Hello”',
        gloss: 'HELLO',
        subtitle: 'American Sign Language (ASL) • Greeting',
        confidence: 94,
        speech: 'Hello',
        emoji: '👋',
        animClass: 'wave',
        cue: 'Brow → Wave Out',
        steps: [
            '1. Place the side of your open index finger near your forehead like a casual salute.',
            '2. Sweep the hand outward and slightly away from your brow.'
        ],
        summary: 'Forehead salute outward sweep'
    },
    iloveyou: {
        title: '“I Love You”',
        gloss: 'I-LOVE-YOU',
        subtitle: 'American Sign Language (ASL) • Expression',
        confidence: 98,
        speech: 'I love you',
        emoji: '🤟',
        animClass: 'pulse',
        cue: 'Thumb + Index + Pinky',
        steps: [
            '1. Extend your thumb, index finger, and pinky finger upright.',
            '2. Keep the middle and ring fingers folded into your palm facing forward.'
        ],
        summary: 'Thumb, index & pinky extended'
    },
    please: {
        title: '“Please”',
        gloss: 'PLEASE',
        subtitle: 'American Sign Language (ASL) • Courtesy',
        confidence: 92,
        speech: 'Please',
        emoji: '🖐️',
        animClass: 'circle',
        cue: 'Flat Palm Circle',
        steps: [
            '1. Place an open, flat palm gently against the center of your chest.',
            '2. Rub in a smooth clockwise circular motion once or twice.'
        ],
        summary: 'Flat palm circular chest motion'
    }
};

const DRAGON_SVG = `
    <svg width="130" height="130" viewBox="0 0 160 160" fill="none">
        <path d="M35 92C22 65 42 38 66 52L82 32l12 18c18-14 42 4 30 28-6 12-18 18-26 28l12 20H52l8-20c-10-4-19-8-25-14z" fill="url(#dragonGradDyn)" />
        <path d="M88 46l8-14 6 12M102 48l10-10 2 14" stroke="#fde047" stroke-width="3" stroke-linecap="round" />
        <circle cx="96" cy="60" r="3.5" fill="#091122" />
        <defs>
            <linearGradient id="dragonGradDyn" x1="30" y1="32" x2="128" y2="128" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fb923c" />
                <stop offset="1" stop-color="#f97316" />
            </linearGradient>
        </defs>
    </svg>`;

const SLIME_SVG = `
    <svg width="130" height="130" viewBox="0 0 160 160" fill="none">
        <path d="M32 106c0-34 22-58 48-58s48 24 48 58c0 16-14 24-48 24s-48-8-48-24z" fill="url(#slimeGradDyn)" />
        <circle cx="62" cy="88" r="7" fill="#091122" />
        <circle cx="98" cy="88" r="7" fill="#091122" />
        <circle cx="64" cy="86" r="2.5" fill="#22d3ee" />
        <circle cx="100" cy="86" r="2.5" fill="#22d3ee" />
        <path d="M70 105c5 4 15 4 20 0" stroke="#091122" stroke-width="3" stroke-linecap="round" />
        <defs>
            <linearGradient id="slimeGradDyn" x1="32" y1="48" x2="128" y2="130" gradientUnits="userSpaceOnUse">
                <stop stop-color="#22d3ee" />
                <stop offset="1" stop-color="#a855f7" />
            </linearGradient>
        </defs>
    </svg>`;

const MONSTER_PRESETS = {
    thornback: {
        cardNumber: 'Monsterpedia #001',
        rarity: 'Forest Beast 🌲',
        rarityClass: 'emerald',
        element: 'Forest / Earth',
        weight: 25,
        name: 'Thornback',
        subtype: 'Forest Beast 🌲',
        idScore: '99% ID',
        description: 'A boar-like creature covered in thick bark armor. Moss grows between its wooden spikes, and glowing green eyes peek through its bark-covered face.',
        behavior: 'Usually peaceful but charges intruders who damage trees.',
        swatches: [
            { color: '#6b4f35', label: 'Bark Brown' },
            { color: '#4d7c0f', label: 'Moss Green' },
            { color: '#4ade80', label: 'Eye Glow' }
        ],
        stat1: { label: 'Bark Armor', value: 95, color: 'var(--emerald)' },
        stat2: { label: 'Charge Force', value: 89, color: 'var(--amber)' },
        imageUrl: 'assets/monsters/thornback.jpg'
    },
    emberjaw: {
        cardNumber: 'Monsterpedia #002',
        rarity: 'Fire Predator 🔥',
        rarityClass: 'rose',
        element: 'Fire / Magma',
        weight: 20,
        name: 'Emberjaw',
        subtype: 'Fire Predator 🔥',
        idScore: '98% ID',
        description: 'A wolf-like monster with molten cracks across its black skin. Each breath releases sparks and smoke.',
        behavior: 'Hunts during the night and leaves scorched footprints.',
        swatches: [
            { color: '#1c1917', label: 'Obsidian Coat' },
            { color: '#f97316', label: 'Molten Orange' },
            { color: '#ef4444', label: 'Ember Core' }
        ],
        stat1: { label: 'Thermal Bite', value: 94, color: 'var(--rose)' },
        stat2: { label: 'Night Stalking', value: 91, color: 'var(--amber)' },
        imageUrl: 'assets/monsters/emberjaw.jpg'
    },
    glimfin: {
        cardNumber: 'Monsterpedia #003',
        rarity: 'Water Spirit 🌊',
        rarityClass: 'aqua',
        element: 'Water / Lumina',
        weight: 25,
        name: 'Glimfin',
        subtype: 'Water Spirit 🌊',
        idScore: '97% ID',
        description: 'A floating fish-like creature with transparent fins that glow blue in the dark.',
        behavior: 'Often seen near lakes and rivers before storms.',
        swatches: [
            { color: '#22d3ee', label: 'Bioluminescent Cyan' },
            { color: '#3b82f6', label: 'Deep Azure' }
        ],
        stat1: { label: 'Fluid Grace', value: 96, color: 'var(--aqua)' },
        stat2: { label: 'Storm Sense', value: 90, color: 'var(--cyan)' },
        imageUrl: 'assets/monsters/glimfin.jpg'
    },
    crystawk: {
        cardNumber: 'Monsterpedia #004',
        rarity: 'Mountain Avian ⛰️',
        rarityClass: 'cyan',
        element: 'Crystal / Sky',
        weight: 22,
        name: 'Crystawk',
        subtype: 'Mountain Avian ⛰️',
        idScore: '98% ID',
        description: 'A giant hawk whose feathers are made of sharp blue crystals.',
        behavior: 'Nests on cliffs and attacks anything threatening its territory.',
        swatches: [
            { color: '#38bdf8', label: 'Prism Blue' },
            { color: '#e2e8f0', label: 'Peak Frost' }
        ],
        stat1: { label: 'Crystal Plume', value: 93, color: 'var(--cyan)' },
        stat2: { label: 'Dive Speed', value: 95, color: 'var(--brand)' },
        imageUrl: 'assets/monsters/crystawk.jpg'
    },
    mireclaw: {
        cardNumber: 'Monsterpedia #005',
        rarity: 'Swamp Stalker 🐊',
        rarityClass: 'emerald',
        element: 'Swamp / Root',
        weight: 25,
        name: 'Mireclaw',
        subtype: 'Swamp Stalker 🐊',
        idScore: '96% ID',
        description: 'A long-limbed reptilian creature covered in mud and vines. Its claws resemble twisted roots.',
        behavior: 'Ambushes prey from muddy waters.',
        swatches: [
            { color: '#3f6212', label: 'Marsh Vine' },
            { color: '#44403c', label: 'Mire Silt' }
        ],
        stat1: { label: 'Camouflage', value: 94, color: 'var(--emerald)' },
        stat2: { label: 'Ambush Grip', value: 88, color: 'var(--amber)' },
        imageUrl: 'assets/monsters/mireclaw.jpg'
    },
    voltusk: {
        cardNumber: 'Monsterpedia #006',
        rarity: 'Electric Beast ⚡',
        rarityClass: 'amber',
        element: 'Electric / Iron',
        weight: 22,
        name: 'Voltusk',
        subtype: 'Electric Beast ⚡',
        idScore: '98% ID',
        description: 'A massive rhinoceros-like creature with glowing yellow horns that crackle with electricity.',
        behavior: 'Creates sparks when angry.',
        swatches: [
            { color: '#facc15', label: 'Arc Yellow' },
            { color: '#334155', label: 'Storm Plate' }
        ],
        stat1: { label: 'Volt Surge', value: 96, color: 'var(--amber)' },
        stat2: { label: 'Horn Impact', value: 93, color: 'var(--rose)' },
        imageUrl: 'assets/monsters/voltusk.jpg'
    },
    frostveil: {
        cardNumber: 'Monsterpedia #007',
        rarity: 'Ice Phantom ❄️',
        rarityClass: 'aqua',
        element: 'Ice / Mist',
        weight: 18,
        name: 'Frostveil',
        subtype: 'Ice Phantom ❄️',
        idScore: '97% ID',
        description: 'A floating white creature wrapped in icy mist. Its body appears to fade in and out of existence.',
        behavior: 'Appears only during snowfall.',
        swatches: [
            { color: '#e0f2fe', label: 'Glacier White' },
            { color: '#7dd3fc', label: 'Mist Blue' }
        ],
        stat1: { label: 'Phase Shift', value: 97, color: 'var(--aqua)' },
        stat2: { label: 'Frost Aura', value: 89, color: 'var(--cyan)' },
        imageUrl: 'assets/monsters/frostveil.jpg'
    },
    dreadmoth: {
        cardNumber: 'Monsterpedia #008',
        rarity: 'Cave Insect 🦋',
        rarityClass: 'rose',
        element: 'Cavern / Shadow',
        weight: 22,
        name: 'Dreadmoth',
        subtype: 'Cave Insect 🦋',
        idScore: '97% ID',
        description: 'A giant black moth with glowing red patterns resembling eyes on its wings.',
        behavior: 'Flies silently in dark caverns.',
        swatches: [
            { color: '#0f172a', label: 'Cavern Black' },
            { color: '#ef4444', label: 'Crimson Eye' }
        ],
        stat1: { label: 'Silent Flight', value: 98, color: 'var(--cyan)' },
        stat2: { label: 'Eye Glare', value: 91, color: 'var(--rose)' },
        imageUrl: 'assets/monsters/dreadmoth.jpg'
    },
    stonehorn: {
        cardNumber: 'Monsterpedia #009',
        rarity: 'Earth Guardian 🪨',
        rarityClass: 'amber',
        element: 'Earth / Crystal',
        weight: 18,
        name: 'Stonehorn',
        subtype: 'Earth Guardian 🪨',
        idScore: '99% ID',
        description: 'A towering quadruped whose body is made entirely of rock plates and crystals.',
        behavior: 'Protects ancient ruins from explorers.',
        swatches: [
            { color: '#78716c', label: 'Granite Plate' },
            { color: '#fde047', label: 'Rune Quartz' }
        ],
        stat1: { label: 'Stone Plating', value: 99, color: 'var(--amber)' },
        stat2: { label: 'Ruin Guard', value: 94, color: 'var(--emerald)' },
        imageUrl: 'assets/monsters/stonehorn.jpg'
    },
    skystrider: {
        cardNumber: 'Monsterpedia #010',
        rarity: 'Wind Serpent 🌪️',
        rarityClass: 'cyan',
        element: 'Wind / Aerial',
        weight: 15,
        name: 'Skystrider',
        subtype: 'Wind Serpent 🌪️',
        idScore: '99% ID',
        description: 'A long, dragon-like creature with feathered wings and silver scales reflecting sunlight.',
        behavior: 'Glides above mountain peaks and rarely lands.',
        swatches: [
            { color: '#e2e8f0', label: 'Silver Scale' },
            { color: '#38bdf8', label: 'Sky Current' }
        ],
        stat1: { label: 'Jetstream Glide', value: 98, color: 'var(--cyan)' },
        stat2: { label: 'Solar Shimmer', value: 92, color: 'var(--amber)' },
        imageUrl: 'assets/monsters/skystrider.jpg'
    }
};

function getDefaultVault() {
    return [
        {
            id: 'default-sign',
            type: 'sign',
            badge: 'Sign Phrase',
            badgeClass: 'aqua',
            time: 'Today, 9:32 AM',
            title: 'ASL: “Thank You”',
            subtitle: '96% match • Chin-to-outward flat hand',
            data: SIGN_PRESETS.thankyou
        },
        {
            id: 'default-thornback',
            type: 'monster',
            badge: 'Monsterpedia',
            badgeClass: 'cyan',
            time: 'Yesterday',
            title: 'Thornback (#001)',
            subtitle: 'Forest Beast 🌲 • Forest / Earth • Bark Brown & Moss Green',
            data: MONSTER_PRESETS.thornback
        },
        {
            id: 'default-lotto',
            type: 'lotto',
            badge: 'Lotto Ticket',
            badgeClass: 'rose',
            time: 'Demo Record',
            title: 'Ultra Lotto 6/58',
            subtitle: '04 • 12 • 23 • 31 • 45 • 56',
            data: {
                game: 'Ultra Lotto 6/58',
                nums: [4, 12, 23, 31, 45, 56]
            }
        }
    ];
}

let toastTimer;
let authMode = 'signin';
let currentUser = null;
let currentSignKey = 'thankyou';
let currentSignCustomImage = null;
let currentMonster = { ...MONSTER_PRESETS.thornback };
let currentLotto = {
    game: 'Ultra Lotto 6/58',
    nums: [4, 12, 23, 31, 45, 56],
    locked: [],
    strategyLabel: 'Pure Random'
};
let lottoStrategy = 'random';
let lottoPhotoSeed = null;
let lottoRerollOffset = 0;

const LOTTO_META = {
    'Ultra Lotto 6/58': { max: 58, hot: [7, 19, 34, 42, 51, 56], schedule: 'Tue/Fri/Sun • 9 PM' },
    'Grand Lotto 6/55': { max: 55, hot: [9, 14, 22, 37, 48, 53], schedule: 'Mon/Wed/Sat • 9 PM' },
    'Super Lotto 6/49': { max: 49, hot: [4, 15, 23, 31, 41, 47], schedule: 'Tue/Thu/Sun • 9 PM' },
    'Mega Lotto 6/45': { max: 45, hot: [5, 11, 20, 29, 36, 43], schedule: 'Mon/Wed/Fri • 9 PM' },
    'Lotto 6/42': { max: 42, hot: [3, 12, 18, 25, 33, 40], schedule: 'Tue/Thu/Sat • 9 PM' }
};
let vaultItems = getDefaultVault();
let hapticsEnabled = true;
let hudEnabled = true;

let recInterval = null;
let recSeconds = 4;
let isRecording = true;
let isPaused = false;
let camStream = null;
let monsterCamStream = null;
let loadingTimers = [];
let monsterSightings = { thornback: 1 };
let pendingMonsterEncounter = null;

function readStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function writeStorage() {
    try {
        const persistableVault = vaultItems.map((item) => {
            if (!item.data || !item.data.imageUrl || !String(item.data.imageUrl).startsWith('blob:')) {
                return item;
            }
            return {
                ...item,
                data: { ...item.data, imageUrl: null }
            };
        });
        const payload = {
            theme: document.documentElement.getAttribute('data-theme') || 'dark',
            hudEnabled,
            hapticsEnabled,
            user: currentUser,
            vaultItems: persistableVault,
            monsterSightings
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
        // Ignore storage errors in restricted environments
    }
}

function triggerHaptic() {
    if (hapticsEnabled && navigator.vibrate) {
        navigator.vibrate(18);
    }
}

function setAuthMode(mode) {
    authMode = mode;
    const isSignUp = mode === 'signup';

    document.getElementById('tabSignIn').classList.toggle('active', !isSignUp);
    document.getElementById('tabSignUp').classList.toggle('active', isSignUp);
    document.getElementById('nameGroup').classList.toggle('hidden', !isSignUp);
    document.getElementById('authHeading').textContent = isSignUp ? 'Create Account' : 'Welcome Back';
    document.getElementById('authSub').textContent = isSignUp
        ? 'Set up your profile to save scans and vault items'
        : 'Sign in to sync your scans and saved vault';
    document.getElementById('authSubmitBtn').textContent = isSignUp ? 'Create Account' : 'Sign In';
    document.getElementById('authPassword').setAttribute(
        'autocomplete',
        isSignUp ? 'new-password' : 'current-password'
    );
}

function togglePassword() {
    const input = document.getElementById('authPassword');
    input.type = input.type === 'password' ? 'text' : 'password';
}

function applyUserSession(user) {
    currentUser = user;
    const greeting = document.getElementById('homeGreeting');
    const avatar = document.getElementById('profileAvatar');
    const nameEl = document.getElementById('profileName');
    const emailEl = document.getElementById('profileEmail');
    const badgeEl = document.getElementById('profileBadge');
    const actionBtn = document.getElementById('authActionBtn');

    if (user && !user.isGuest) {
        const firstName = user.name.split(' ')[0];
        greeting.textContent = 'Ready to Scan, ' + firstName + '?';
        avatar.textContent = user.name.slice(0, 2).toUpperCase();
        nameEl.textContent = user.name;
        emailEl.textContent = user.email;
        badgeEl.textContent = 'Signed In';
        badgeEl.className = 'badge-pill emerald';
        actionBtn.textContent = 'Sign Out';
    } else {
        greeting.textContent = 'Ready to Scan?';
        avatar.textContent = 'G';
        nameEl.textContent = 'Guest Explorer';
        emailEl.textContent = 'Not signed in';
        badgeEl.textContent = 'Guest';
        badgeEl.className = 'badge-pill';
        actionBtn.textContent = 'Sign In / Switch Account';
    }
}

function handleAuth(event) {
    event.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const rawName = document.getElementById('authName').value.trim();
    const remember = document.getElementById('rememberMe').checked;

    if (!email) {
        toast('Please enter your email address');
        return;
    }
    if (password.length < 4) {
        toast('Password must be at least 4 characters');
        return;
    }

    const fallbackName = email.split('@')[0].replace(/[._-]+/g, ' ');
    const displayName = (authMode === 'signup' && rawName)
        ? rawName
        : fallbackName.replace(/\b\w/g, (c) => c.toUpperCase());

    applyUserSession({ name: displayName, email, isGuest: false, remembered: remember });
    writeStorage();
    triggerHaptic();
    toast(authMode === 'signup' ? 'Account created (Demo)' : 'Signed in as ' + displayName);
    show('home');
}

function demoLogin() {
    document.getElementById('authEmail').value = 'alex@visionlab.app';
    document.getElementById('authPassword').value = 'demo1234';
    applyUserSession({
        name: 'Alex Rivera',
        email: 'alex@visionlab.app',
        isGuest: false,
        remembered: true
    });
    writeStorage();
    triggerHaptic();
    toast('Signed in with Demo Account');
    show('home');
}

function guestLogin() {
    applyUserSession({ name: 'Guest Explorer', email: '', isGuest: true, remembered: false });
    writeStorage();
    toast('Continuing in Guest Mode');
    show('home');
}

function logoutUser() {
    const wasSignedIn = currentUser && !currentUser.isGuest;
    applyUserSession(null);
    writeStorage();
    document.getElementById('authPassword').value = '';
    show('login');
    if (wasSignedIn) {
        toast('Signed out');
    }
}

function clearLoadingTimers() {
    loadingTimers.forEach((timerId) => clearTimeout(timerId));
    loadingTimers = [];
}

function runLoadingFlow(screenId, fillId, pendingColor, onComplete) {
    const screen = document.getElementById(screenId);
    const fill = document.getElementById(fillId);
    if (!screen || !fill) return;

    const steps = Array.from(screen.querySelectorAll('.step-check'));
    fill.style.transition = 'none';
    fill.style.width = '0%';
    steps.forEach((step) => {
        step.classList.remove('done');
        const dot = step.querySelector('.step-dot');
        if (dot) {
            dot.innerHTML = '&#9675;';
            dot.style.color = pendingColor;
        }
    });

    // Force layout flush so the CSS transition plays from 0% cleanly on repeat runs
    void fill.offsetWidth;
    fill.style.transition = 'width 0.38s cubic-bezier(0.22, 1, 0.36, 1)';

    const markStep = (index, pct) => {
        fill.style.width = pct + '%';
        const step = steps[index];
        if (step) {
            step.classList.add('done');
            const dot = step.querySelector('.step-dot');
            if (dot) {
                dot.innerHTML = '&#10003;';
                dot.style.color = 'var(--emerald)';
            }
        }
    };

    loadingTimers.push(setTimeout(() => markStep(0, 35), 260));
    loadingTimers.push(setTimeout(() => markStep(1, 72), 680));
    loadingTimers.push(setTimeout(() => markStep(2, 100), 1100));
    loadingTimers.push(setTimeout(() => {
        clearLoadingTimers();
        onComplete();
    }, 1450));
}

function show(id) {
    const target = document.getElementById(id);
    if (!target) return;

    clearLoadingTimers();

    if (id !== 'captureVideo') {
        stopLiveCamera();
        stopRecTimer();
    } else {
        startRecTimer();
    }

    if (id !== 'monsterScan') {
        stopMonsterLiveCam();
    }

    document.querySelectorAll('.screen').forEach((screen) => {
        screen.classList.remove('active');
    });

    target.classList.add('active');
    target.scrollTop = 0;

    const shell = document.getElementById('phoneShell');
    shell.setAttribute('data-accent', target.dataset.accent || 'brand');

    const nav = document.getElementById('bottomNav');
    const showNav = target.dataset.nav === 'true';
    nav.classList.toggle('visible', showNav);

    if (showNav) {
        const activeTab = target.dataset.tab || id;
        nav.querySelectorAll('.nav-item').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.target === activeTab);
        });
    }

    if (id === 'analyzingSign') {
        runLoadingFlow('analyzingSign', 'signProgressFill', 'var(--aqua)', () => {
            triggerHaptic();
            show('signResult');
        });
    } else if (id === 'monsterScan') {
        runLoadingFlow('monsterScan', 'monsterProgressFill', 'var(--cyan)', () => {
            if (pendingMonsterEncounter) {
                finalizeMonsterEncounter(pendingMonsterEncounter);
                pendingMonsterEncounter = null;
            }
            triggerHaptic();
            show('dragonResult');
        });
    } else if (id === 'predicting') {
        runLoadingFlow('predicting', 'lottoProgressFill', 'var(--rose)', () => {
            makePrediction();
        });
    }
}

function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
}

function toggleTheme(sw) {
    sw.classList.toggle('on');
    document.documentElement.setAttribute(
        'data-theme',
        sw.classList.contains('on') ? 'light' : 'dark'
    );
    writeStorage();
}

function toggleHudGrid(sw) {
    sw.classList.toggle('on');
    hudEnabled = sw.classList.contains('on');
    document.getElementById('phoneShell').classList.toggle('hide-hud', !hudEnabled);
    writeStorage();
    toast(hudEnabled ? 'Viewfinder grid enabled' : 'Viewfinder grid hidden');
}

function toggleHaptics(sw) {
    sw.classList.toggle('on');
    hapticsEnabled = sw.classList.contains('on');
    writeStorage();
    if (hapticsEnabled) triggerHaptic();
    toast(hapticsEnabled ? 'Haptic feedback on' : 'Haptic feedback off');
}

/* Sign Language Demo Logic */
function renderSignResult(preset, customImageUrl) {
    document.getElementById('signConfidenceBadge').textContent = preset.confidence + '% Match';
    document.getElementById('signGlossPill').textContent = 'ASL Gloss: ' + preset.gloss;
    document.getElementById('signTitle').textContent = preset.title;
    document.getElementById('signSubtitle').textContent = preset.subtitle;
    document.getElementById('signConfidenceValue').textContent = preset.confidence + '%';
    document.getElementById('signConfidenceFill').style.width = preset.confidence + '%';
    document.getElementById('signStepsText').innerHTML =
        '<b style="color:var(--text-main);">Execution Steps:</b><br>' +
        preset.steps.join('<br>');

    const stage = document.getElementById('signVisualStage');
    if (customImageUrl) {
        stage.classList.add('clickable');
        stage.innerHTML =
            '<div class="hud-pill" id="signGlossPill">ASL Gloss: ' + preset.gloss + '</div>' +
            '<img src="' + customImageUrl + '" alt="Captured sign">' +
            '<div class="hud-pill hud-pill-bottom">Tap to view</div>';
    } else {
        stage.classList.remove('clickable');
        const emoji = preset.emoji || '🤚';
        const anim = preset.animClass || 'outward';
        const cue = preset.cue || preset.summary;
        stage.innerHTML =
            '<div class="hud-pill" id="signGlossPill">ASL Gloss: ' + preset.gloss + '</div>' +
            '<div class="sign-prop">' +
            '<div class="sign-emoji ' + anim + '" aria-hidden="true">' + emoji + '</div>' +
            '<span class="sign-motion-tag">' + cue + '</span>' +
            '</div>';
    }
}

function updateAnalyzingHandProp(preset, customImageUrl) {
    const prop = document.getElementById('analyzingHandProp');
    if (!prop) return;
    if (customImageUrl) {
        prop.innerHTML = '<img src="' + customImageUrl + '" alt="Analyzing sign" style="max-height:175px;border-radius:12px;">';
        return;
    }
    const emoji = preset.emoji || '🤚';
    const anim = preset.animClass || 'outward';
    prop.innerHTML =
        '<div class="sign-emoji ' + anim + '" aria-hidden="true">' + emoji + '</div>' +
        '<span class="sign-motion-tag">Tracking Handshape...</span>';
}

function selectSignSample(key, chipBtn) {
    const preset = SIGN_PRESETS[key];
    if (!preset) return;
    currentSignKey = key;
    currentSignCustomImage = null;

    if (chipBtn) {
        chipBtn.closest('.chip-row').querySelectorAll('.chip').forEach((c) => {
            c.classList.remove('active');
        });
        chipBtn.classList.add('active');
    }

    renderSignResult(preset, null);
    triggerHaptic();
    show('signResult');
}

function analyzeSignCapture() {
    const preset = SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou;
    currentSignCustomImage = null;
    updateAnalyzingHandProp(preset, null);
    renderSignResult(preset, null);
    show('analyzingSign');
}

function analyzeSignUpload() {
    const preset = SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou;
    updateAnalyzingHandProp(preset, currentSignCustomImage);
    renderSignResult(preset, currentSignCustomImage);
    show('analyzingSign');
}

function speakCurrentSign() {
    const preset = SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(preset.speech);
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
        toast('Speaking: ' + preset.speech);
    } else {
        toast('Speech not supported in this browser');
    }
}

function saveCurrentSign() {
    const preset = SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou;
    const item = {
        id: 'sign-' + Date.now(),
        type: 'sign',
        badge: 'Sign Phrase',
        badgeClass: 'aqua',
        time: 'Just now',
        title: 'ASL: ' + preset.title,
        subtitle: preset.confidence + '% match • ' + preset.summary,
        data: { ...preset, imageUrl: currentSignCustomImage }
    };
    vaultItems.unshift(item);
    writeStorage();
    renderVault();
    triggerHaptic();
    toast('Saved ' + preset.title + ' to Vault');
}

/* Live Camera & Recording Timer */
function formatTimer(seconds) {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return mins + ':' + secs;
}

function startRecTimer() {
    stopRecTimer();
    const label = document.getElementById('recTimerLabel');
    const dot = document.getElementById('recDot');
    isRecording = true;
    isPaused = false;
    label.textContent = 'REC • ' + formatTimer(recSeconds);
    dot.style.animationPlayState = 'running';

    recInterval = setInterval(() => {
        if (isRecording && !isPaused) {
            recSeconds += 1;
            label.textContent = 'REC • ' + formatTimer(recSeconds);
        }
    }, 1000);
}

function stopRecTimer() {
    if (recInterval) {
        clearInterval(recInterval);
        recInterval = null;
    }
}

function toggleRecording() {
    isRecording = !isRecording;
    if (isRecording) {
        isPaused = false;
        document.getElementById('recDot').style.animationPlayState = 'running';
        toast('Recording resumed');
    } else {
        document.getElementById('recDot').style.animationPlayState = 'paused';
        toast('Recording stopped');
    }
}

function togglePauseCapture() {
    isPaused = !isPaused;
    const video = document.getElementById('liveCamVideo');
    if (camStream && video) {
        if (isPaused) video.pause();
        else video.play();
    }
    document.getElementById('recDot').style.animationPlayState = isPaused ? 'paused' : 'running';
    toast(isPaused ? 'Preview paused' : 'Preview resumed');
}

async function toggleLiveCamera() {
    const btn = document.getElementById('liveCamBtn');
    const video = document.getElementById('liveCamVideo');
    const mesh = document.getElementById('handMeshSvg');

    if (camStream) {
        stopLiveCamera();
        toast('Live camera turned off');
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast('Camera API unavailable — using HUD demo');
        return;
    }

    try {
        camStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false
        });
        video.srcObject = camStream;
        video.classList.remove('hidden');
        mesh.classList.add('hidden');
        btn.textContent = 'Live Cam: ON';
        toast('Live camera active');
    } catch {
        toast('Camera permission denied — using HUD demo');
    }
}

function stopLiveCamera() {
    const btn = document.getElementById('liveCamBtn');
    const video = document.getElementById('liveCamVideo');
    const mesh = document.getElementById('handMeshSvg');

    if (camStream) {
        camStream.getTracks().forEach((track) => track.stop());
        camStream = null;
    }
    if (video) {
        video.srcObject = null;
        video.classList.add('hidden');
    }
    if (mesh) mesh.classList.remove('hidden');
    if (btn) btn.textContent = 'Live Cam: OFF';
}

/* Monstrous Scanner + Quick Radar + Color-Matched Sampling */
async function toggleMonsterLiveCam() {
    const btn = document.getElementById('monsterCamBtn');
    const video = document.getElementById('monsterCamVideo');

    if (monsterCamStream) {
        stopMonsterLiveCam();
        toast('Radar camera turned off');
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast('Camera API unavailable — using radar HUD');
        return;
    }

    try {
        monsterCamStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
            audio: false
        });
        video.srcObject = monsterCamStream;
        video.classList.remove('hidden');
        btn.textContent = 'Live Cam: ON';
        toast('AR radar camera active');
    } catch {
        toast('Camera permission denied — using radar HUD');
    }
}

function stopMonsterLiveCam() {
    const btn = document.getElementById('monsterCamBtn');
    const video = document.getElementById('monsterCamVideo');

    if (monsterCamStream) {
        monsterCamStream.getTracks().forEach((track) => track.stop());
        monsterCamStream = null;
    }
    if (video) {
        video.srcObject = null;
        video.classList.add('hidden');
    }
    if (btn) btn.textContent = 'Live Cam: OFF';
}

function updateMonsterDiscoveryUI() {
    const total = Object.keys(MONSTER_PRESETS).length;
    const unlocked = Object.keys(MONSTER_PRESETS).filter((k) => (monsterSightings[k] || 0) > 0).length;
    const pct = total ? Math.round((unlocked / total) * 100) : 0;

    const badge = document.getElementById('discoveryCountBadge');
    const fill = document.getElementById('discoveryProgressFill');
    if (badge) badge.textContent = unlocked + ' / ' + total + ' Unlocked';
    if (fill) fill.style.width = pct + '%';
}

function renderMonsterPresets() {
    const list = document.getElementById('monsterPresetsList');
    if (!list) return;

    updateMonsterDiscoveryUI();

    list.innerHTML = Object.entries(MONSTER_PRESETS).map(([key, monster]) => {
        const count = monsterSightings[key] || 0;
        if (count === 0) {
            return (
                '<div class="list-row" style="cursor:pointer;" onclick="toast(\'Locked — Use Quick Radar Scan to discover!\')">' +
                '<div class="list-row-left">' +
                '<div class="preset-thumb locked">?</div>' +
                '<span class="badge-pill">Undiscovered</span>' +
                '<span style="color:var(--text-dim);">???</span>' +
                '</div>' +
                '<span style="font-size:12px;color:var(--text-dim);">Locked</span>' +
                '</div>'
            );
        }

        const thumb = monster.imageUrl
            ? '<img class="preset-thumb" src="' + monster.imageUrl + '" alt="' + monster.name + '">'
            : '';
        return (
            '<div class="list-row" style="cursor:pointer;" onclick="selectMonsterPreset(\'' + key + '\')">' +
            '<div class="list-row-left">' +
            thumb +
            '<span class="badge-pill ' + (monster.rarityClass || 'cyan') + '">' + monster.rarity + '</span>' +
            '<span>' + monster.name + '</span>' +
            '</div>' +
            '<span style="font-size:12px;color:var(--cyan);">x' + count + ' &rsaquo;</span>' +
            '</div>'
        );
    }).join('');
}

function updateSightingBadge(text, badgeClass) {
    const badge = document.getElementById('monsterSightingBadge');
    if (!badge) return;
    if (!text) {
        badge.classList.add('hidden');
        return;
    }
    badge.textContent = text;
    badge.className = 'badge-pill ' + (badgeClass || 'cyan');
}

function finalizeMonsterEncounter(key) {
    const preset = MONSTER_PRESETS[key];
    if (!preset) return;

    const prevCount = monsterSightings[key] || 0;
    const nextCount = prevCount + 1;
    monsterSightings[key] = nextCount;
    writeStorage();
    renderMonsterPresets();

    renderMonsterResult({ ...preset });
    if (prevCount === 0) {
        updateSightingBadge('New Discovery!', 'emerald');
        toast('Discovered ' + preset.name + '!');
    } else {
        updateSightingBadge('Sighting #' + nextCount, 'cyan');
        toast('Encountered ' + preset.name + ' (x' + nextCount + ')');
    }
}

function startRandomMonsterScan() {
    const entries = Object.entries(MONSTER_PRESETS);
    const weighted = [];
    entries.forEach(([key, monster]) => {
        const isNew = (monsterSightings[key] || 0) === 0;
        const w = (monster.weight || 25) + (isNew ? 25 : 0);
        for (let i = 0; i < w; i += 5) weighted.push(key);
    });

    const chosenKey = weighted[Math.floor(Math.random() * weighted.length)] || entries[0][0];
    pendingMonsterEncounter = chosenKey;

    const radar = document.getElementById('scanRadarContent');
    if (radar) {
        radar.innerHTML =
            '<div class="hud-pill" id="scanHudLabel">Sweeping Area...</div>' +
            '<div class="radar-wrap">' +
            '<div class="radar-ring"></div>' +
            '<div class="radar-ring inner"></div>' +
            '<div class="radar-sweep"></div>' +
            '<div class="radar-core">?</div>' +
            '</div>';
    }

    triggerHaptic();
    show('monsterScan');
}

function renderMonsterResult(monster) {
    currentMonster = monster;
    document.getElementById('dragonCardNumber').textContent = monster.cardNumber;
    const classBadge = document.getElementById('dragonClassBadge');
    classBadge.textContent = monster.rarity;
    classBadge.className = 'badge-pill ' + (monster.rarityClass || 'amber');

    const stage = document.getElementById('resultDragonStage');
    if (monster.imageUrl) {
        stage.classList.add('clickable');
        stage.innerHTML =
            '<div class="hud-pill" id="dragonElementPill">Element: ' + monster.element + '</div>' +
            '<img src="' + monster.imageUrl + '" alt="Scanned creature">' +
            '<div class="hud-pill hud-pill-bottom">Tap to view</div>';
    } else {
        stage.classList.remove('clickable');
        stage.innerHTML =
            '<div class="hud-pill" id="dragonElementPill">Element: ' + monster.element + '</div>' +
            (monster.svg || DRAGON_SVG);
    }

    document.getElementById('dragonName').textContent = monster.name;
    document.getElementById('dragonSubtype').textContent = monster.subtype;
    document.getElementById('dragonIdBadge').textContent = monster.idScore;
    document.getElementById('dragonDescription').textContent = monster.description;
    document.getElementById('dragonBehavior').textContent =
        monster.behavior || 'Observes surroundings before reacting.';

    document.getElementById('dragonSwatches').innerHTML = monster.swatches
        .map((sw) => '<span class="swatch"><i style="background:' + sw.color + ';"></i> ' + sw.label + '</span>')
        .join('');

    document.getElementById('dragonStat1Label').textContent = monster.stat1.label;
    document.getElementById('dragonStat1Val').textContent = monster.stat1.value + '%';
    document.getElementById('dragonStat1Fill').style.width = monster.stat1.value + '%';
    document.getElementById('dragonStat1Fill').style.background = monster.stat1.color;

    document.getElementById('dragonStat2Label').textContent = monster.stat2.label;
    document.getElementById('dragonStat2Val').textContent = monster.stat2.value + '%';
    document.getElementById('dragonStat2Fill').style.width = monster.stat2.value + '%';
    document.getElementById('dragonStat2Fill').style.background = monster.stat2.color;
}

function viewResultImage(kind) {
    if (kind === 'sign') {
        const img = document.querySelector('#signVisualStage img');
        if (!img) return;
        const title = document.getElementById('signTitle').textContent;
        const sub = document.getElementById('signSubtitle').textContent;
        openImageViewer(img.src, title, sub);
        return;
    }

    if (kind === 'monster') {
        const img = document.querySelector('#resultDragonStage img');
        if (!img) return;
        openImageViewer(
            img.src,
            currentMonster.name + ' (' + currentMonster.cardNumber + ')',
            currentMonster.subtype + ' • ' + currentMonster.element
        );
    }
}

function openImageViewer(src, title, subtitle) {
    const modal = document.getElementById('imageViewerModal');
    const img = document.getElementById('imageViewerImg');
    if (!modal || !img || !src) return;

    img.src = src;
    document.getElementById('imageViewerTitle').textContent = title || 'Image Preview';
    document.getElementById('imageViewerSub').textContent = subtitle || 'Full View';
    modal.classList.add('open');
}

function closeImageViewer() {
    const modal = document.getElementById('imageViewerModal');
    if (modal) modal.classList.remove('open');
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeImageViewer();
    }
});

function selectMonsterPreset(key) {
    const preset = MONSTER_PRESETS[key];
    if (!preset) return;

    pendingMonsterEncounter = null;
    const radar = document.getElementById('scanRadarContent');
    const visual = preset.imageUrl
        ? '<img src="' + preset.imageUrl + '" alt="' + preset.name + '" style="max-width:100%;max-height:210px;object-fit:contain;">'
        : preset.svg;

    if (radar) {
        radar.innerHTML =
            '<div class="hud-pill" id="scanHudLabel">Inspecting: ' + preset.name + '</div>' +
            visual;
    }

    const sightings = monsterSightings[key] || 1;
    updateSightingBadge('Sighting #' + sightings, 'cyan');
    renderMonsterResult({ ...preset });
    triggerHaptic();
    show('monsterScan');
}

function analyzeImageTone(imgElement, callback) {
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 24;
        canvas.height = 24;
        ctx.drawImage(imgElement, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;

        const buckets = {};
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            sumR += r;
            sumG += g;
            sumB += b;
            count += 1;

            const qr = Math.min(255, Math.round(r / 32) * 32);
            const qg = Math.min(255, Math.round(g / 32) * 32);
            const qb = Math.min(255, Math.round(b / 32) * 32);
            const hex = '#' + [qr, qg, qb].map((v) => v.toString(16).padStart(2, '0')).join('');
            buckets[hex] = (buckets[hex] || 0) + 1;
        }

        const top = Object.entries(buckets)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 2)
            .map(([hex]) => ({ color: hex, label: hex.toUpperCase() }));

        let affinity = 'Forest / Nature';
        if (count > 0) {
            const avgR = sumR / count;
            const avgG = sumG / count;
            const avgB = sumB / count;
            if (avgB >= avgR && avgB >= avgG) affinity = 'Cyber / Electric';
            else if (avgR >= avgG + 15 && avgR >= avgB) affinity = 'Fire / Warm';
        }

        callback(top.length ? top : MONSTER_PRESETS.thornback.swatches, affinity);
    } catch {
        callback(MONSTER_PRESETS.thornback.swatches, 'Adaptive / Visual');
    }
}

function previewFile(input, targetId) {
    const target = document.getElementById(targetId);
    if (!input.files || !input.files[0]) return;

    const file = input.files[0];
    if (!file.type.startsWith('image/')) {
        toast('Please pick an image file');
        return;
    }

    const url = URL.createObjectURL(file);
    if (targetId === 'monsterQuickPreview') {
        input.value = '';
    }
    if (targetId === 'signPreview') {
        currentSignCustomImage = url;
        target.innerHTML =
            '<div class="hud-pill">' + file.name + '</div>' +
            '<button type="button" class="hud-pill hud-pill-btn" style="left:auto;right:12px;color:#fda4af;" onclick="clearSignImage()">&times; Remove</button>' +
            '<img src="' + url + '" alt="Selected sign">';
        renderSignResult(SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou, url);
        toast('Sign image loaded');
        return;
    }

    if (targetId === 'lottoSeedPreview') {
        computePhotoSeedHash(url, file.name, (hash) => {
            lottoPhotoSeed = { name: file.name, hash };
            lottoRerollOffset = 0;
            document.getElementById('lottoSeedLabel').textContent = 'Photo Seed: ' + file.name;
            document.getElementById('lottoClearSeedBtn').classList.remove('hidden');
            toast('Photo seed ready: ' + file.name);
        });
        return;
    }

    pendingMonsterEncounter = null;
    if (targetId === 'monsterPreview' || targetId === 'externalPreview') {
        target.textContent = 'Selected: ' + file.name;
    }
    if (targetId === 'monsterPreview') {
        document.getElementById('monsterClearBtn').classList.remove('hidden');
    } else if (targetId === 'externalPreview') {
        document.getElementById('externalClearBtn').classList.remove('hidden');
    }
    const radar = document.getElementById('scanRadarContent');
    if (radar) {
        radar.innerHTML =
            '<div class="hud-pill" id="scanHudLabel">' + file.name + '</div>' +
            '<img src="' + url + '" alt="Image to scan" style="max-width:100%;max-height:210px;object-fit:contain;">';
    }

    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
    const normalized = cleanName.toLowerCase();
    const matchedEntry = Object.entries(MONSTER_PRESETS).find(([key, m]) => (
        normalized.includes(key.toLowerCase()) || normalized.includes(m.name.toLowerCase())
    ));

    if (matchedEntry) {
        const [matchedKey, matched] = matchedEntry;
        monsterSightings[matchedKey] = (monsterSightings[matchedKey] || 0) + 1;
        writeStorage();
        renderMonsterPresets();
        updateSightingBadge('Matched Entry', 'emerald');
        renderMonsterResult({ ...matched, imageUrl: url });
        if (targetId === 'monsterQuickPreview') {
            show('monsterScan');
        } else {
            toast('Matched Monsterpedia: ' + matched.name);
        }
        return;
    }

    const titleName = cleanName.replace(/\b\w/g, (c) => c.toUpperCase()) || 'Uploaded Creature';

    const probe = new Image();
    probe.onload = () => {
        analyzeImageTone(probe, (swatches, affinity) => {
            updateSightingBadge('Photo Scan', 'cyan');
            renderMonsterResult({
                cardNumber: 'Monsterpedia #099',
                rarity: 'Custom Scan',
                rarityClass: 'cyan',
                element: affinity,
                name: titleName,
                subtype: 'User-Uploaded Specimen',
                idScore: '94% ID',
                description: 'Generated from "' + file.name + '" using live browser pixel color sampling (demo mode, no database).',
                behavior: 'Newly discovered specimen; behavior profile pending field observation.',
                swatches,
                stat1: { label: 'Visual Clarity', value: 94, color: 'var(--emerald)' },
                stat2: { label: 'Energy Signature', value: 87, color: 'var(--cyan)' },
                imageUrl: url
            });
            if (targetId === 'monsterQuickPreview') {
                show('monsterScan');
            }
        });
    };
    probe.src = url;
    if (targetId !== 'monsterQuickPreview') {
        toast('Creature file ready to scan');
    }
}

function clearSignImage() {
    currentSignCustomImage = null;
    const input = document.getElementById('signFile');
    if (input) input.value = '';

    const preset = SIGN_PRESETS[currentSignKey] || SIGN_PRESETS.thankyou;
    const preview = document.getElementById('signPreview');
    if (preview) {
        preview.innerHTML =
            '<div class="hud-pill">Sample: ASL ' + preset.title + '</div>' +
            '<div class="sign-prop">' +
            '<div class="sign-emoji ' + preset.animClass + '" aria-hidden="true">' + preset.emoji + '</div>' +
            '<span class="sign-motion-tag">' + preset.cue + '</span>' +
            '</div>';
    }

    updateAnalyzingHandProp(preset, null);
    renderSignResult(preset, null);
    toast('Uploaded sign image removed');
}

function clearMonsterFile(source) {
    const isInternal = source === 'monster';
    const input = document.getElementById(isInternal ? 'monsterFile' : 'externalFile');
    const preview = document.getElementById(isInternal ? 'monsterPreview' : 'externalPreview');
    const clearBtn = document.getElementById(isInternal ? 'monsterClearBtn' : 'externalClearBtn');

    if (input) input.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    if (preview) {
        preview.textContent = isInternal
            ? 'Default sample: thornback.jpg'
            : 'No external file chosen (will use Thornback sample)';
    }

    const radar = document.getElementById('scanRadarContent');
    if (radar) {
        radar.innerHTML =
            '<div class="hud-pill" id="scanHudLabel">Sweeping Area...</div>' +
            '<div class="radar-wrap">' +
            '<div class="radar-ring"></div>' +
            '<div class="radar-ring inner"></div>' +
            '<div class="radar-sweep"></div>' +
            '<div class="radar-core">?</div>' +
            '</div>';
    }
    updateSightingBadge('', '');
    renderMonsterResult({ ...MONSTER_PRESETS.thornback });
    toast('Uploaded creature image removed');
}

function saveCurrentMonster() {
    const swatchNames = currentMonster.swatches.map((s) => s.label).join(' & ');
    const item = {
        id: 'monster-' + Date.now(),
        type: 'monster',
        badge: 'Monsterpedia',
        badgeClass: 'cyan',
        time: 'Just now',
        title: currentMonster.name + ' (' + currentMonster.cardNumber.replace('Monsterpedia ', '') + ')',
        subtitle: currentMonster.rarity.replace(' Class', '') + ' • ' + currentMonster.element + ' • ' + swatchNames,
        data: { ...currentMonster }
    };
    vaultItems.unshift(item);
    writeStorage();
    renderVault();
    triggerHaptic();
    toast('Saved ' + currentMonster.name + ' to Vault');
}

/* Lotto Number Lab */
function pad2(n) {
    return String(n).padStart(2, '0');
}

function getLottoMeta(game) {
    return LOTTO_META[game] || LOTTO_META['Ultra Lotto 6/58'];
}

function updateLottoGameMeta() {
    const game = document.getElementById('lottoGame').value;
    const meta = getLottoMeta(game);
    document.getElementById('lottoHotNums').textContent = meta.hot.slice(0, 3).map(pad2).join(', ');
    document.getElementById('lottoSchedule').textContent = meta.schedule;
    const poolMatch = game.match(/\d+\/\d+/);
    if (poolMatch) {
        document.getElementById('statLotto').textContent = poolMatch[0];
    }
}

function setLottoStrategy(mode, chipBtn) {
    lottoStrategy = mode;
    if (chipBtn) {
        chipBtn.closest('.chip-row').querySelectorAll('.chip').forEach((c) => {
            c.classList.remove('rose-active');
        });
        chipBtn.classList.add('rose-active');
    }
}

function parseLottoNumbers(raw, max, limit) {
    if (!raw) return [];
    const seen = [];
    raw.split(/[\s,;|]+/).forEach((part) => {
        const n = parseInt(part, 10);
        if (!Number.isNaN(n) && n >= 1 && n <= max && !seen.includes(n)) {
            seen.push(n);
        }
    });
    return typeof limit === 'number' ? seen.slice(0, limit) : seen;
}

function computePhotoSeedHash(url, fileName, callback) {
    let hash = 2166136261;
    for (let i = 0; i < fileName.length; i += 1) {
        hash ^= fileName.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const img = new Image();
    img.onload = () => {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 16;
            canvas.height = 16;
            ctx.drawImage(img, 0, 0, 16, 16);
            const data = ctx.getImageData(0, 0, 16, 16).data;
            for (let i = 0; i < data.length; i += 8) {
                hash ^= data[i] + (data[i + 1] << 4) + (data[i + 2] << 8);
                hash = Math.imul(hash, 16777619);
            }
        } catch {
            // Fall back to filename hash if pixel read fails
        }
        callback(hash >>> 0);
    };
    img.onerror = () => callback(hash >>> 0);
    img.src = url;
}

function clearLottoSeed() {
    lottoPhotoSeed = null;
    lottoRerollOffset = 0;
    document.getElementById('lottoSeedFile').value = '';
    document.getElementById('lottoSeedLabel').textContent = 'Photo Lucky Seed: None (Optional)';
    document.getElementById('lottoClearSeedBtn').classList.add('hidden');
    toast('Photo seed cleared');
}

function createMulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function startLottoGeneration() {
    lottoRerollOffset = 0;
    const badge = document.getElementById('lottoSamplingBadge');
    const sub = document.getElementById('lottoComputingSub');

    if (lottoPhotoSeed) {
        badge.textContent = 'Photo Seed';
        sub.textContent = 'Deriving deterministic picks from "' + lottoPhotoSeed.name + '"';
    } else if (lottoStrategy === 'balanced') {
        badge.textContent = 'Balanced';
        sub.textContent = 'Balancing Even/Odd & Low/High range split';
    } else if (lottoStrategy === 'hot') {
        badge.textContent = 'Hot Weighted';
        sub.textContent = 'Applying demo hot-frequency weights & constraints';
    } else {
        badge.textContent = 'Sampling';
        sub.textContent = 'Applying range constraints & sorting unique picks';
    }

    show('predicting');
}

function renderLottoResult(game, nums, locked, strategyLabel) {
    const meta = getLottoMeta(game);
    const lockedList = Array.isArray(locked) ? locked : [];
    const label = strategyLabel || 'Pure Random';

    currentLotto = {
        game,
        nums,
        locked: lockedList,
        strategyLabel: label
    };

    document.getElementById('resultGame').textContent = game;
    document.getElementById('lottoStrategyBadge').textContent = label;
    document.getElementById('numberSet').innerHTML = nums
        .map((n, idx) => {
            const cls = lockedList.includes(n) ? 'lotto-ball locked' : 'lotto-ball';
            return '<span class="' + cls + '" data-num="' + n + '" style="animation-delay:' + (idx * 60) + 'ms">' + pad2(n) + '</span>';
        })
        .join('');

    const evenCount = nums.filter((n) => n % 2 === 0).length;
    const oddCount = nums.length - evenCount;
    const pct = Math.round((evenCount / nums.length) * 100);
    document.getElementById('lottoSpreadLabel').textContent = evenCount + ' Even / ' + oddCount + ' Odd';
    document.getElementById('lottoSpreadFill').style.width = Math.max(15, pct) + '%';

    const sum = nums.reduce((acc, n) => acc + n, 0);
    const mid = Math.floor(meta.max / 2);
    const lowCount = nums.filter((n) => n <= mid).length;
    const highCount = nums.length - lowCount;
    let consec = 0;
    for (let i = 0; i < nums.length - 1; i += 1) {
        if (nums[i + 1] === nums[i] + 1) consec += 1;
    }

    document.getElementById('lottoSumVal').textContent = String(sum);
    document.getElementById('lottoRangeVal').textContent = lowCount + ' Low / ' + highCount + ' High';
    document.getElementById('lottoConsecVal').textContent = consec + (consec === 1 ? ' Pair' : ' Pairs');
    document.getElementById('lottoLockedVal').textContent = lockedList.length ? lockedList.map(pad2).join(', ') : 'None';

    const simRow = document.getElementById('simBallsRow');
    simRow.innerHTML = '';
    simRow.classList.add('hidden');
    document.getElementById('simResultLabel').textContent = 'Test this ticket against a random draw';

    const poolMatch = game.match(/\d+\/\d+/);
    if (poolMatch) {
        document.getElementById('statLotto').textContent = poolMatch[0];
    }
}

function makePrediction() {
    const game = document.getElementById('lottoGame').value;
    const meta = getLottoMeta(game);
    const max = meta.max;

    const locked = parseLottoNumbers(document.getElementById('lottoLuckyInput').value, max, 3);
    const excludedRaw = parseLottoNumbers(document.getElementById('lottoExcludeInput').value, max);
    const excluded = excludedRaw.filter((n) => !locked.includes(n));

    if (excluded.length !== excludedRaw.length) {
        toast('Locked lucky numbers kept over exclusions');
    }

    let pool = [];
    for (let n = 1; n <= max; n += 1) {
        if (!locked.includes(n) && !excluded.includes(n)) {
            pool.push(n);
        }
    }

    if (pool.length + locked.length < 6) {
        toast('Too many excluded numbers — cleared exclusions');
        pool = [];
        for (let n = 1; n <= max; n += 1) {
            if (!locked.includes(n)) pool.push(n);
        }
    }

    const rng = lottoPhotoSeed
        ? createMulberry32(lottoPhotoSeed.hash + lottoRerollOffset)
        : Math.random;
    if (lottoPhotoSeed) {
        lottoRerollOffset += 1;
    }

    const nums = [...locked];
    const mid = Math.floor(max / 2);

    while (nums.length < 6 && pool.length > 0) {
        let candidates = pool;

        if (!lottoPhotoSeed && lottoStrategy === 'balanced') {
            const needEven = nums.filter((n) => n % 2 === 0).length < 3;
            const needLow = nums.filter((n) => n <= mid).length < 3;
            const ideal = pool.filter((n) => (n % 2 === 0) === needEven && (n <= mid) === needLow);
            const halfIdeal = pool.filter((n) => (n % 2 === 0) === needEven || (n <= mid) === needLow);
            if (ideal.length) candidates = ideal;
            else if (halfIdeal.length) candidates = halfIdeal;
        }

        let picked;
        if (!lottoPhotoSeed && lottoStrategy === 'hot') {
            const weighted = [];
            candidates.forEach((n) => {
                const weight = meta.hot.includes(n) ? 3 : 1;
                for (let w = 0; w < weight; w += 1) weighted.push(n);
            });
            picked = weighted[Math.floor(rng() * weighted.length)];
        } else {
            picked = candidates[Math.floor(rng() * candidates.length)];
        }

        nums.push(picked);
        pool = pool.filter((n) => n !== picked);
    }

    nums.sort((a, b) => a - b);

    const strategyLabel = lottoPhotoSeed
        ? 'Photo Seed'
        : lottoStrategy === 'balanced'
            ? 'Balanced Split'
            : lottoStrategy === 'hot'
                ? 'Hot Weighted'
                : 'Pure Random';

    renderLottoResult(game, nums, locked, strategyLabel);
    triggerHaptic();
    show('lottoResult');
}

function simulateLottoDraw() {
    const meta = getLottoMeta(currentLotto.game);
    const winning = [];
    while (winning.length < 6) {
        const n = Math.floor(Math.random() * meta.max) + 1;
        if (!winning.includes(n)) winning.push(n);
    }
    winning.sort((a, b) => a - b);

    const hits = winning.filter((n) => currentLotto.nums.includes(n));

    document.querySelectorAll('#numberSet .lotto-ball').forEach((ball) => {
        const val = parseInt(ball.dataset.num, 10);
        ball.classList.toggle('matched', hits.includes(val));
    });

    const simRow = document.getElementById('simBallsRow');
    simRow.innerHTML = winning
        .map((n) => '<span class="sim-ball' + (hits.includes(n) ? ' hit' : '') + '">' + pad2(n) + '</span>')
        .join('');
    simRow.classList.remove('hidden');

    const label = document.getElementById('simResultLabel');
    label.textContent = hits.length === 0
        ? '0/6 Match — Better luck next draw!'
        : hits.length + '/6 Match — ' + hits.map(pad2).join(', ') + ' hit!';

    if (hits.length > 0) triggerHaptic();
    toast('Simulated draw: ' + hits.length + '/6 match');
}

function copyLottoNumbers() {
    const text = currentLotto.game + ': ' + currentLotto.nums.map(pad2).join(' - ');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => { });
    }
    triggerHaptic();
    toast('Copied: ' + currentLotto.nums.map(pad2).join(' - '));
}

function saveCurrentLotto() {
    const formatted = currentLotto.nums.map(pad2).join(' • ');
    const item = {
        id: 'lotto-' + Date.now(),
        type: 'lotto',
        badge: 'Lotto Ticket',
        badgeClass: 'rose',
        time: 'Just now',
        title: currentLotto.game,
        subtitle: formatted + ' (' + currentLotto.strategyLabel + ')',
        data: { ...currentLotto }
    };
    vaultItems.unshift(item);
    writeStorage();
    renderVault();
    triggerHaptic();
    toast('Saved ticket to Vault');
}

/* Saved Vault & Home Counters */
function renderVault() {
    const list = document.getElementById('vaultList');
    const badge = document.getElementById('vaultCountBadge');
    const recent = document.getElementById('recentActivityList');

    badge.textContent = vaultItems.length + (vaultItems.length === 1 ? ' Item' : ' Items');

    const signCount = vaultItems.filter((i) => i.type === 'sign').length;
    const monsterCount = vaultItems.filter((i) => i.type === 'monster').length;
    document.getElementById('statSigns').textContent = String(signCount).padStart(2, '0');
    document.getElementById('statMonsters').textContent = String(monsterCount).padStart(2, '0');

    list.innerHTML = vaultItems.map((item) => {
        const mono = item.type === 'lotto' ? 'font-family:var(--font-mono);' : '';
        return (
            '<div class="card" style="cursor:pointer;" onclick="openVaultItem(\'' + item.id + '\')">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '<span class="badge-pill ' + item.badgeClass + '">' + item.badge + '</span>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:11px;color:var(--text-dim);">' + item.time + '</span>' +
            '<button type="button" class="auth-link" style="color:var(--text-dim);" onclick="removeVaultItem(\'' + item.id + '\', event)" aria-label="Remove">&times;</button>' +
            '</div>' +
            '</div>' +
            '<b style="font-size:15px;">' + item.title + '</b>' +
            '<p style="font-size:12px;color:var(--text-muted);margin-top:4px;' + mono + '">' + item.subtitle + '</p>' +
            '</div>'
        );
    }).join('');

    const recentSlice = vaultItems.slice(0, 2);
    recent.innerHTML = recentSlice.map((item) => {
        const shortTag = item.type === 'sign' ? 'ASL' : item.type === 'monster' ? 'SCAN' : 'LOTTO';
        const tagClass = item.type === 'sign' ? 'aqua' : item.type === 'monster' ? 'cyan' : 'rose';
        return (
            '<div class="list-row" style="cursor:pointer" onclick="openVaultItem(\'' + item.id + '\')">' +
            '<div class="list-row-left">' +
            '<span class="badge-pill ' + tagClass + '">' + shortTag + '</span>' +
            '<span>' + item.title + '</span>' +
            '</div>' +
            '<span style="font-size:12px;color:var(--text-dim);">View &rsaquo;</span>' +
            '</div>'
        );
    }).join('');
}

function openVaultItem(id) {
    const item = vaultItems.find((entry) => entry.id === id);
    if (!item) return;

    if (item.type === 'sign') {
        renderSignResult(item.data, item.data.imageUrl || null);
        show('signResult');
    } else if (item.type === 'monster') {
        updateSightingBadge('Saved Vault', 'cyan');
        renderMonsterResult(item.data);
        show('dragonResult');
    } else if (item.type === 'lotto') {
        renderLottoResult(item.data.game, item.data.nums, item.data.locked, item.data.strategyLabel);
        show('lottoResult');
    }
}

function removeVaultItem(id, event) {
    event.stopPropagation();
    vaultItems = vaultItems.filter((item) => item.id !== id);
    if (vaultItems.length === 0) {
        vaultItems = getDefaultVault();
        toast('Restored default demo items');
    } else {
        toast('Removed from Vault');
    }
    writeStorage();
    renderVault();
}

function resetDemoData() {
    vaultItems = getDefaultVault();
    monsterSightings = { thornback: 1 };
    pendingMonsterEncounter = null;
    hudEnabled = true;
    hapticsEnabled = true;
    document.getElementById('hudSwitch').classList.add('on');
    document.getElementById('hapticSwitch').classList.add('on');
    document.getElementById('phoneShell').classList.remove('hide-hud');
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('themeSwitch').classList.remove('on');
    updateSightingBadge('', '');
    renderMonsterPresets();
    renderMonsterResult({ ...MONSTER_PRESETS.thornback });
    renderSignResult(SIGN_PRESETS.thankyou, null);
    renderLottoResult('Ultra Lotto 6/58', [4, 12, 23, 31, 45, 56]);
    writeStorage();
    renderVault();
    toast('Demo data & settings reset');
}

/* Initialize Demo State */
(function initApp() {
    const saved = readStorage();
    if (saved) {
        if (saved.theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            document.getElementById('themeSwitch').classList.add('on');
        }
        if (typeof saved.hudEnabled === 'boolean') {
            hudEnabled = saved.hudEnabled;
            document.getElementById('hudSwitch').classList.toggle('on', hudEnabled);
            document.getElementById('phoneShell').classList.toggle('hide-hud', !hudEnabled);
        }
        if (typeof saved.hapticsEnabled === 'boolean') {
            hapticsEnabled = saved.hapticsEnabled;
            document.getElementById('hapticSwitch').classList.toggle('on', hapticsEnabled);
        }
        if (Array.isArray(saved.vaultItems) && saved.vaultItems.length > 0) {
            vaultItems = saved.vaultItems;
        }
        if (saved.monsterSightings && typeof saved.monsterSightings === 'object') {
            monsterSightings = saved.monsterSightings;
        }
        if (saved.user) {
            applyUserSession(saved.user);
        }
    }

    renderMonsterPresets();
    renderVault();
    updateLottoGameMeta();
    renderLottoResult(currentLotto.game, currentLotto.nums, currentLotto.locked, currentLotto.strategyLabel);

    setTimeout(() => {
        const splash = document.getElementById('splash');
        if (splash && splash.classList.contains('active')) {
            const shouldSkipLogin = saved && saved.user && saved.user.remembered && !saved.user.isGuest;
            show(shouldSkipLogin ? 'home' : 'login');
        }
    }, 1800);
})();
