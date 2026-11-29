
const world = document.getElementById("world");
const sceneTitle = document.getElementById("sceneTitle");
const sceneCaption = document.getElementById("sceneCaption");
const sceneCount = document.getElementById("sceneCount");
const progressBar = document.getElementById("progressBar");
const timer = document.getElementById("timer");

const playButton = document.getElementById("playPause");
const restartButton = document.getElementById("restart");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");

const TOTAL_DURATION = 180000;

// ------------------------------
// BACKGROUND AND OBJECTS
// ------------------------------

function sky(color = "#83c9ef") {
    return `
        <rect width="960" height="540" fill="${color}"/>
        <circle cx="820" cy="85" r="45" fill="#ffda4d"/>

        <g fill="white">
            <ellipse cx="220" cy="100" rx="65" ry="23"/>
            <ellipse cx="265" cy="90" rx="45" ry="25"/>
            <ellipse cx="530" cy="80" rx="65" ry="22"/>
        </g>

        <rect y="375" width="960" height="165" fill="#999889"/>
        <path d="M0 465 H960"
            stroke="#f4e6b0"
            stroke-width="5"
            stroke-dasharray="55 30"/>
    `;
}

function houses() {
    return `
        <g>
            <rect x="100" y="280" width="190" height="105"
                fill="#efd3a6" stroke="#805337" stroke-width="4"/>

            <path d="M80 280 L195 205 L310 280 Z"
                fill="#a64e39" stroke="#713d2e" stroke-width="4"/>

            <rect x="170" y="320" width="45" height="65" fill="#986044"/>
            <rect x="115" y="300" width="35" height="30" fill="#a9e0ec"/>
            <rect x="240" y="300" width="35" height="30" fill="#a9e0ec"/>

            <rect x="690" y="280" width="190" height="105"
                fill="#efd3a6" stroke="#805337" stroke-width="4"/>

            <path d="M670 280 L785 205 L900 280 Z"
                fill="#a64e39" stroke="#713d2e" stroke-width="4"/>

            <rect x="760" y="320" width="45" height="65" fill="#986044"/>
            <rect x="705" y="300" width="35" height="30" fill="#a9e0ec"/>
            <rect x="830" y="300" width="35" height="30" fill="#a9e0ec"/>
        </g>
    `;
}

// Static people: no walking or body animation.
function person(x, y, shirt = "#328c53") {
    return `
        <g transform="translate(${x} ${y})">
            <path d="M-8 -10 L-13 48 M8 -10 L13 48"
                stroke="#263b4d"
                stroke-width="12"
                stroke-linecap="round"/>

            <path d="M-13 48 L-28 55 M13 48 L29 55"
                stroke="#222"
                stroke-width="9"
                stroke-linecap="round"/>

            <path d="M-17 -75 L-28 -40 L-35 -8"
                stroke="#e7b08b"
                stroke-width="10"
                fill="none"
                stroke-linecap="round"/>

            <path d="M17 -75 L28 -40 L35 -8"
                stroke="#e7b08b"
                stroke-width="10"
                fill="none"
                stroke-linecap="round"/>

            <path d="M-17 -75 L17 -75 L22 -10 L-22 -10 Z"
                fill="${shirt}"
                stroke="#444"
                stroke-width="2"/>

            <rect x="-6" y="-90" width="12" height="18"
                fill="#e7b08b"/>

            <circle cy="-112" r="23" fill="#e7b08b"/>

            <path d="M-22 -114 Q-24 -144 0 -141
                Q25 -140 22 -110
                Q5 -131 -22 -114"
                fill="#28201b"/>

            <circle cx="-8" cy="-112" r="2.5" fill="#222"/>
            <circle cx="8" cy="-112" r="2.5" fill="#222"/>

            <path d="M-7 -100 Q0 -94 7 -100"
                stroke="#8c4436"
                stroke-width="2"
                fill="none"/>
        </g>
    `;
}

function tree(x, y) {
    return `
        <g transform="translate(${x} ${y})">
            <rect x="-8" y="-45" width="16" height="65" fill="#76512f"/>
            <circle cy="-65" r="35" fill="#328b49"/>
            <circle cx="-25" cy="-48" r="25" fill="#48a75c"/>
            <circle cx="24" cy="-48" r="25" fill="#237b3e"/>
        </g>
    `;
}

function sign() {
    return `
        <g>
            <rect x="40" y="180" width="205" height="85"
                rx="8" fill="#fff4d8"
                stroke="#68442e" stroke-width="6"/>

            <text x="142" y="215" text-anchor="middle"
                font-size="23" font-weight="bold" fill="#333">
                BARANGAY
            </text>

            <text x="142" y="244" text-anchor="middle"
                font-size="23" font-weight="bold" fill="#333">
                SAN ISIDRO
            </text>
        </g>
    `;
}

// Static plastic bottle by default.
// Set floating = true only in the flood scene.
function bottle(x, y, floating = false) {
    return `
        <g class="${floating ? "floating-trash" : ""}"
           transform="translate(${x} ${y})">

            <rect x="-8" y="-18" width="16" height="35"
                rx="5"
                fill="#6ac5ed"
                stroke="#24789e"
                stroke-width="2"/>

            <rect x="-4" y="-23" width="8" height="6"
                fill="#347c9c"/>
        </g>
    `;
}

// Static garbage. It never floats.
function garbage(x, y) {
    return `
        <g transform="translate(${x} ${y})">
            <path d="M-13 -5 H13 L10 13 H-10 Z"
                fill="#e8e8df"
                stroke="#666"
                stroke-width="2"/>

            <path d="M-9 -8 H9"
                stroke="#555"
                stroke-width="3"/>
        </g>
    `;
}

// Food wrapper. Set floating = true only in the flood scene.
function wrapper(x, y, floating = false) {
    return `
        <g class="${floating ? "floating-trash" : ""}"
           transform="translate(${x} ${y})">

            <path d="M-17 -8 L15 -11 L19 8 L-13 12 Z"
                fill="#f0b84b"
                stroke="#a56b24"
                stroke-width="2"/>

            <path d="M-10 0 L12 -2"
                stroke="#fff1c9"
                stroke-width="3"/>
        </g>
    `;
}

function bin(x, y, color, label) {
    return `
        <g transform="translate(${x} ${y})">
            <rect width="60" height="70" rx="5"
                fill="${color}"
                stroke="#333"
                stroke-width="2"/>

            <path d="M-3 0 H63"
                stroke="#333"
                stroke-width="5"/>

            <text x="30" y="40"
                text-anchor="middle"
                fill="white"
                font-size="10"
                font-weight="bold">
                ${label}
            </text>
        </g>
    `;
}

function clouds() {
    return `
        <g fill="#38495a">
            <ellipse cx="300" cy="90" rx="100" ry="40"/>
            <ellipse cx="400" cy="85" rx="110" ry="50"/>
            <ellipse cx="550" cy="90" rx="110" ry="45"/>
        </g>
    `;
}

function rain() {
    let result = "";

    for (let i = 0; i < 100; i++) {
        const x = (i * 83) % 960;
        const y = (i * 47) % 420;

        result += `
            <line class="rain-drop"
                x1="${x}"
                y1="${y}"
                x2="${x - 8}"
                y2="${y + 25}"
                stroke="#d9f3ff"
                stroke-width="2"/>
        `;
    }

    return `<g>${result}</g>`;
}

function monthCard(x, label, color, description) {
    return `
        <g transform="translate(${x} 170)">
            <rect width="260" height="180" rx="12"
                fill="#e9f0df"
                stroke="${color}"
                stroke-width="5"/>

            <rect width="260" height="55" rx="8" fill="${color}"/>

            <text x="130" y="36"
                text-anchor="middle"
                fill="white"
                font-size="25"
                font-weight="bold">
                ${label}
            </text>

            <text x="130" y="145"
                text-anchor="middle"
                fill="#355c3e"
                font-size="19"
                font-weight="bold">
                ${description}
            </text>
        </g>
    `;
}

// ------------------------------
// GARBAGE TRUCK
// ------------------------------

// Truck starts off-screen to the left.
// It travels to the right and stops beside the bins.
function garbageTruck() {
    return `
        <g class="truck-drive">

            <rect x="0" y="290" width="270" height="120"
                rx="12"
                fill="#288b4e"
                stroke="#15562e"
                stroke-width="5"/>

            <rect x="270" y="255" width="120" height="155"
                rx="10"
                fill="#257c48"
                stroke="#15562e"
                stroke-width="4"/>

            <rect x="290" y="275" width="75" height="50"
                fill="#aee2ee"
                stroke="#15562e"
                stroke-width="3"/>

            <text x="135" y="355"
                fill="white"
                font-size="25"
                font-weight="bold"
                text-anchor="middle">
                GARBAGE
            </text>

            <circle cx="80" cy="415" r="24" fill="#222"/>
            <circle cx="80" cy="415" r="10" fill="#aaa"/>

            <circle cx="340" cy="415" r="24" fill="#222"/>
            <circle cx="340" cy="415" r="10" fill="#aaa"/>

        </g>
    `;
}

// ------------------------------
// SCENES
// ------------------------------

const scenes = [
    {
        duration: 15000,
        title: "A Sunny Morning",
        caption: "A sunny morning in Barangay San Isidro. Children walk to school, neighbors greet each other, and residents go about their daily activities.",
        draw: () => `
            ${sky()}
            ${houses()}
            ${tree(70, 390)}
            ${tree(900, 390)}
            ${person(320, 390, "#f5f0df")}
            ${person(430, 390, "#f5f0df")}
            ${person(550, 390, "#f5f0df")}
            ${person(760, 390, "#29834d")}
            ${person(850, 390, "#e78ba1")}
            ${sign()}
        `
    },

    {
        duration: 15000,
        title: "Improper Waste Disposal",
        caption: "Some residents throw plastic bottles, food wrappers, and garbage onto the streets. Others leave trash beside drainage openings.",
        draw: () => `
            ${sky()}
            ${houses()}
            ${person(360, 390, "#8058a3")}
            ${person(650, 390, "#e68a9a")}
            ${bottle(450, 450)}
            ${wrapper(530, 460)}
            ${garbage(700, 470)}
            ${sign()}
        `
    },

    {
        duration: 15000,
        title: "Clogged Drainage",
        caption: "Plastic bags, bottles, food packaging, and leaves block the drainage. Water can no longer flow properly.",
        draw: () => `
            ${sky()}
            ${houses()}

            <rect x="180" y="390" width="600" height="100"
                rx="10"
                fill="#343b39"
                stroke="#161b19"
                stroke-width="8"/>

            <path d="M200 420 H760 M200 455 H760"
                stroke="#78837e"
                stroke-width="6"/>

            ${bottle(300, 435)}
            ${wrapper(420, 435)}
            ${garbage(550, 445)}
            ${garbage(650, 435)}
        `
    },

    {
        duration: 20000,
        title: "Heavy Rain and Flooding",
        caption: "Dark clouds appear and heavy rain begins. Because the drainage is blocked, water rises on the streets and plastic bottles and food wrappers float along the road.",
        draw: () => `
            ${sky("#65798b")}
            ${houses()}
            ${clouds()}
            ${rain()}

            <path class="water-wave"
                d="M0 430 Q120 410 240 430 T480 430
                   T720 430 T960 430 L960 540 L0 540 Z"
                fill="#438db5"
                opacity=".9"/>

            ${bottle(300, 460, true)}
            ${wrapper(500, 475, true)}
            ${wrapper(750, 455, true)}

            ${garbage(650, 480)}
        `
    },

    {
        duration: 20000,
        title: "Proyektong Kinis",
        caption: "After the rain subsides and conditions are safe, students plan a community cleanup. They invite barangay officials and residents to participate.",
        draw: () => `
            ${sky()}
            ${houses()}
            ${sign()}

            <rect x="260" y="160" width="440" height="65"
                rx="8"
                fill="#fff4d5"
                stroke="#286a42"
                stroke-width="5"/>

            <text x="480" y="202"
                text-anchor="middle"
                font-size="31"
                font-weight="bold"
                fill="#286a42">
                PROYEKTONG KINIS
            </text>

            ${person(300, 390, "#f3f0df")}
            ${person(420, 390, "#f3f0df")}
            ${person(560, 390, "#328d51")}
            ${person(700, 390, "#d99148")}
        `
    },

    {
        duration: 30000,
        title: "Community Cleanup",
        caption: "Students, barangay officials, and residents work together. They collect trash, segregate waste, and clean drainage areas while wearing appropriate protective equipment.",
        draw: () => `
            ${sky()}
            ${houses()}

            ${person(250, 390, "#f5e8cc")}
            ${person(430, 390, "#f5e8cc")}
            ${person(620, 390, "#328c53")}

            ${bin(750, 425, "#338d51", "BIO")}
            ${bin(835, 425, "#277ec2", "PLASTIC")}

            ${garbage(300, 455)}
            ${wrapper(480, 455)}

            <text x="480" y="180"
                text-anchor="middle"
                fill="#286a42"
                font-size="28"
                font-weight="bold">
                TOGETHER WE CAN MAKE A DIFFERENCE!
            </text>
        `
    },

    {
        duration: 15000,
        title: "Proper Waste Collection",
        caption: "A garbage truck arrives every Tuesday and Thursday to collect properly segregated household waste. The truck stops beside the collection bins.",
        draw: () => `
            ${sky()}
            ${houses()}

            ${bin(730, 410, "#2785c9", "PLASTIC")}
            ${bin(820, 410, "#348e50", "BIO")}

            ${garbageTruck()}

            <text x="480" y="190"
                text-anchor="middle"
                fill="#286a42"
                font-size="27"
                font-weight="bold">
                EVERY TUESDAY & THURSDAY
            </text>
        `
    },

    {
        duration: 30000,
        title: "Three-Month Transformation",
        caption: "The barangay gradually improves from Month 1 to Month 3. Garbage piles disappear, streets become cleaner, and drainage canals are properly maintained.",
        draw: () => `
            ${sky()}
            ${houses()}

            ${monthCard(35, "MONTH 1", "#a14b3d", "DIRTY STREETS")}
            ${monthCard(350, "MONTH 2", "#c08b32", "IMPROVING")}
            ${monthCard(665, "MONTH 3", "#328a4d", "CLEAN STREETS")}

            ${garbage(140, 370)}
            ${garbage(200, 380)}
            ${bottle(260, 370)}

            ${garbage(440, 380)}
            ${tree(795, 390)}
            ${tree(875, 390)}
        `
    },

    {
        duration: 20000,
        title: "A Clean and Happy Community",
        caption: "The roads are clean, garbage is properly segregated, and drainage areas are maintained. Residents happily walk along clean streets.",
        draw: () => `
            ${sky()}
            ${houses()}
            ${tree(70, 390)}
            ${tree(900, 390)}

            ${person(300, 390, "#f5f0df")}
            ${person(420, 390, "#f5f0df")}
            ${person(570, 390, "#328c53")}
            ${person(720, 390, "#e68ba1")}

            ${bin(810, 420, "#2785c9", "PLASTIC")}

            <text x="480" y="190"
                text-anchor="middle"
                fill="#246c3c"
                font-size="36"
                font-weight="bold">
                MALINIS NA BARANGAY!
            </text>
        `
    }
];

// ------------------------------
// TIMELINE
// ------------------------------

const sceneStarts = [];
let total = 0;

scenes.forEach(scene => {
    sceneStarts.push(total);
    total += scene.duration;
});

if (total !== TOTAL_DURATION) {
    console.error("Scene durations must total exactly 180 seconds.");
}

let elapsed = 0;
let playing = true;
let lastFrame = null;
let currentScene = -1;

function getSceneIndex(time) {
    for (let i = sceneStarts.length - 1; i >= 0; i--) {
        if (time >= sceneStarts[i]) return i;
    }

    return 0;
}

function showScene(index) {
    index = Math.max(0, Math.min(index, scenes.length - 1));

    currentScene = index;

    // Rebuilding the SVG also restarts the truck's arrival animation
    // when the user returns to this scene.
    world.innerHTML = scenes[index].draw();

    sceneTitle.textContent = scenes[index].title;
    sceneCaption.textContent = scenes[index].caption;
    sceneCount.textContent = `Scene ${index + 1} / ${scenes.length}`;

    previousButton.disabled = index === 0;
    nextButton.disabled = index === scenes.length - 1;
}

function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function updateControls() {
    progressBar.style.width =
        `${(elapsed / TOTAL_DURATION) * 100}%`;

    timer.textContent = formatTime(elapsed);
}

function animate(timestamp) {
    if (lastFrame === null) {
        lastFrame = timestamp;
    }

    const delta = Math.min(timestamp - lastFrame, 250);
    lastFrame = timestamp;

    if (playing) {
        elapsed = Math.min(elapsed + delta, TOTAL_DURATION);

        if (elapsed >= TOTAL_DURATION) {
            playing = false;
            playButton.textContent = "▶ Replay";
        }

        const index = getSceneIndex(elapsed);

        if (index !== currentScene) {
            showScene(index);
        }
    }

    updateControls();
    requestAnimationFrame(animate);
}

// ------------------------------
// BUTTONS
// ------------------------------

playButton.addEventListener("click", () => {
    if (elapsed >= TOTAL_DURATION) {
        elapsed = 0;
        showScene(0);
    }

    playing = !playing;
    lastFrame = null;

    playButton.textContent =
        playing ? "Ⅱ Pause" : "▶ Play";
});

restartButton.addEventListener("click", () => {
    elapsed = 0;
    playing = true;
    lastFrame = null;

    showScene(0);
    updateControls();

    playButton.textContent = "Ⅱ Pause";
});

nextButton.addEventListener("click", () => {
    const index = getSceneIndex(elapsed);
    const nextIndex = Math.min(index + 1, scenes.length - 1);

    elapsed = sceneStarts[nextIndex];

    showScene(nextIndex);

    playing = true;
    lastFrame = null;

    playButton.textContent = "Ⅱ Pause";
    updateControls();
});

previousButton.addEventListener("click", () => {
    const index = getSceneIndex(elapsed);
    const previousIndex = Math.max(index - 1, 0);

    elapsed = sceneStarts[previousIndex];

    showScene(previousIndex);

    playing = true;
    lastFrame = null;

    playButton.textContent = "Ⅱ Pause";
    updateControls();
});

// ------------------------------
// START
// ------------------------------

showScene(0);
updateControls();
requestAnimationFrame(animate);
