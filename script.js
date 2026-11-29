
const world = document.getElementById("world");
const title = document.getElementById("sceneTitle");
const caption = document.getElementById("sceneCaption");
const count = document.getElementById("sceneCount");
const progress = document.getElementById("progressBar");
const timer = document.getElementById("timer");
const playButton = document.getElementById("playPause");
const restartButton = document.getElementById("restart");

const TOTAL_DURATION = 180000;

const sceneDurations = [
    15000, 15000, 15000,
    20000, 20000, 30000,
    15000, 30000, 20000
];

let elapsed = 0;
let playing = true;
let lastTime = 0;
let currentScene = -1;
let frame = null;

function person(x, y, shirt = "#398b55", action = "walk") {
    const walking = action === "walk";

    return `
    <g transform="translate(${x} ${y})">
        <g class="${walking ? "walking" : ""}">
            <path d="M-9 -5 L-13 30 L-20 55"
                stroke="#25384c" stroke-width="10"
                stroke-linecap="round" fill="none"/>
            <path d="M9 -5 L13 30 L20 55"
                stroke="#25384c" stroke-width="10"
                stroke-linecap="round" fill="none"/>
            <path d="M-20 55 H-7 M14 55 H28"
                stroke="#272727" stroke-width="8"
                stroke-linecap="round"/>
        </g>

        <path d="M-13 -55 L-27 -25 L-25 -5"
            stroke="#e6ac87" stroke-width="9"
            stroke-linecap="round" fill="none"/>

        <path d="M13 -55 L27 -25 L30 -5"
            stroke="#e6ac87" stroke-width="9"
            stroke-linecap="round" fill="none"/>

        <path d="M-17 -60 Q0 -70 17 -60
                 L20 -10 L-20 -10 Z"
            fill="${shirt}" stroke="#333" stroke-width="2"/>

        <rect x="-6" y="-76" width="12" height="18"
            rx="5" fill="#e6ac87"/>

        <ellipse cx="0" cy="-94" rx="21" ry="24"
            fill="#e6ac87" stroke="#9b684e"/>

        <path d="M-20 -96 Q-25 -124 0 -120
                 Q24 -122 21 -93
                 Q9 -109 -2 -107
                 Q-12 -106 -20 -96"
            fill="#29201b"/>

        <circle cx="-7" cy="-94" r="2.5" fill="#222"/>
        <circle cx="7" cy="-94" r="2.5" fill="#222"/>

        <path d="M-7 -82 Q0 -76 7 -82"
            stroke="#813d32" stroke-width="2"
            fill="none" stroke-linecap="round"/>
    </g>`;
}

function student(x, y, action = "walk") {
    return `
    <g>
        ${person(x, y, "#f6f5ec", action)}
        <rect x="${x + 13}" y="${y - 60}"
            width="14" height="35" rx="5"
            fill="#d64a42"/>
    </g>`;
}

function house(x, y, color = "#efd2a3") {
    return `
    <g transform="translate(${x} ${y})">
        <rect width="170" height="115"
            fill="${color}" stroke="#82563e" stroke-width="3"/>
        <path d="M-12 0 L85 -65 L182 0 Z"
            fill="#a54e39" stroke="#70392d" stroke-width="3"/>
        <rect x="65" y="45" width="40" height="70" fill="#986044"/>
        <rect x="15" y="25" width="35" height="30"
            fill="#a9ddeb" stroke="#79533c" stroke-width="3"/>
        <rect x="120" y="25" width="35" height="30"
            fill="#a9ddeb" stroke="#79533c" stroke-width="3"/>
    </g>`;
}

function tree(x, y) {
    return `
    <g transform="translate(${x} ${y})">
        <rect x="-7" y="-45" width="14" height="60" fill="#80552e"/>
        <circle cy="-65" r="34" fill="#318b45"/>
        <circle cx="-23" cy="-49" r="24" fill="#48a65b"/>
        <circle cx="22" cy="-49" r="25" fill="#267b3d"/>
    </g>`;
}

function bottle(x, y) {
    return `
    <g class="floating" transform="translate(${x} ${y})">
        <path d="M-5 -12 H5 V-6 Q12 0 9 14 H-9 Q-12 0 -5 -6 Z"
            fill="#6bc0e8" stroke="#24739b" stroke-width="2"/>
        <rect x="-4" y="-17" width="8" height="5" fill="#347fa3"/>
    </g>`;
}

function trash(x, y, color = "#e6e6e6") {
    return `
    <g transform="translate(${x} ${y})">
        <path d="M-12 -5 H12 L9 13 H-9 Z"
            fill="${color}" stroke="#666" stroke-width="2"/>
        <path d="M-8 -7 H8" stroke="#555" stroke-width="3"/>
    </g>`;
}

function sky(rainy = false) {
    return `
    <rect width="960" height="540"
        fill="${rainy ? "#627486" : "#83c9ef"}"/>

    ${rainy ? "" : `
        <circle cx="820" cy="75" r="42" fill="#ffda51"/>
        <g fill="#fff">
            <ellipse cx="200" cy="95" rx="65" ry="20"/>
            <ellipse cx="245" cy="90" rx="45" ry="24"/>
            <ellipse cx="510" cy="70" rx="65" ry="20"/>
        </g>
    `}`;
}

function road(dirty = false) {
    return `
    <rect x="0" y="375" width="960" height="165"
        fill="${dirty ? "#9b9685" : "#858e91"}"/>
    <path d="M0 460 H960"
        stroke="#f4e8b5" stroke-width="4"
        stroke-dasharray="45 30"/>
    ${dirty ? `
        ${trash(160, 420)}
        ${trash(400, 470)}
        ${trash(690, 430)}
        ${bottle(800, 410)}
        ${trash(850, 490, "#c5a27e")}
    ` : ""}
    `;
}

function neighborhood(dirty = false) {
    return `
        ${house(90, 260)}
        ${house(680, 260, "#e8c9a0")}
        ${tree(55, 370)}
        ${tree(900, 370)}
        ${road(dirty)}
    `;
}

function sign() {
    return `
    <g transform="translate(35 170)">
        <rect width="180" height="75" rx="5"
            fill="#fff7dc" stroke="#65432c" stroke-width="5"/>
        <text x="90" y="31" text-anchor="middle"
            font-size="22" font-weight="bold" fill="#333">BARANGAY</text>
        <text x="90" y="57" text-anchor="middle"
            font-size="24" font-weight="bold" fill="#333">SAN ISIDRO</text>
    </g>`;
}

function rain() {
    let drops = "";

    for (let i = 0; i < 75; i++) {
        const x = (i * 83) % 960;
        const y = (i * 47) % 500;

        drops += `
            <line class="rain-drop"
                x1="${x}" y1="${y}"
                x2="${x - 8}" y2="${y + 24}"
                stroke="#d4efff" stroke-width="2"/>
        `;
    }

    return drops;
}

function cloud() {
    return `
    <g fill="#354455">
        <ellipse cx="300" cy="80" rx="130" ry="48"/>
        <ellipse cx="420" cy="85" rx="120" ry="55"/>
        <ellipse cx="600" cy="70" rx="130" ry="50"/>
    </g>`;
}

function protectiveGear(x, y) {
    return `
    <g transform="translate(${x} ${y})">
        <path d="M-23 -116 Q0 -137 23 -116"
            fill="none" stroke="#f2c44c" stroke-width="9"/>
        <path d="M-16 -60 L-25 -25"
            stroke="#f0c64e" stroke-width="5"/>
        <circle cx="0" cy="-94" r="23"
            fill="none" stroke="#fff" stroke-width="3"/>
    </g>`;
}

function bin(x, y, color, label) {
    return `
    <g transform="translate(${x} ${y})">
        <rect width="55" height="75" rx="5"
            fill="${color}" stroke="#444" stroke-width="2"/>
        <path d="M-3 0 H58" stroke="#333" stroke-width="5"/>
        <text x="27" y="43" font-size="10"
            font-weight="bold" text-anchor="middle" fill="white">${label}</text>
    </g>`;
}

const scenes = [
    {
        title: "A Sunny Morning",
        caption: "A sunny morning in Barangay San Isidro. Children walk to school, neighbors greet each other, and residents go about their daily activities.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${sign()}
            ${student(280, 385)}
            ${student(390, 395)}
            ${student(500, 380)}
            ${person(740, 380, "#328b55", "wave")}
            ${person(835, 380, "#e88a9a")}
        `
    },

    {
        title: "Improper Waste Disposal",
        caption: "Some residents throw plastic bottles, food wrappers, and garbage onto the streets. Others leave trash beside drainage openings.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${person(400, 385, "#7358a1", "wave")}
            ${bottle(450, 270)}
            ${trash(540, 410)}
            ${trash(630, 430)}
            ${person(760, 385, "#e88a9a")}
            ${sign()}
        `
    },

    {
        title: "Clogged Drainage",
        caption: "Plastic bags, bottles, food packaging, and leaves block the drainage. Water can no longer flow properly.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            <rect x="270" y="400" width="420" height="65"
                fill="#4c4b45" stroke="#222" stroke-width="6"/>
            <path d="M285 410 H675 M285 435 H675"
                stroke="#777" stroke-width="5"/>
            ${trash(350, 420)}
            ${trash(450, 425)}
            ${bottle(550, 425)}
            <path d="M290 445 Q400 420 500 445 T670 445"
                fill="none" stroke="#60472e" stroke-width="10"/>
        `
    },

    {
        title: "Heavy Rain and Flooding",
        caption: "Dark clouds appear and heavy rain begins. Because the drainage is blocked, water rises on the streets and garbage floats along the road.",
        draw: () => `
            ${sky(true)}
            ${neighborhood(true)}
            ${cloud()}
            ${rain()}
            <rect class="flood-water" x="0" y="425"
                width="960" height="115"
                fill="#4c9dbd" opacity=".85"/>
            ${bottle(350, 430)}
            ${trash(550, 460)}
            ${trash(750, 450)}
        `
    },

    {
        title: "Proyektong Kinis",
        caption: "After the rain becomes lighter and conditions are safe, students decide to carry out Proyektong Kinis in their barangay. They invite barangay officials and residents to participate.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            <rect x="285" y="165" width="390" height="70"
                rx="8" fill="#fff4d4" stroke="#36844d" stroke-width="5"/>
            <text x="480" y="210" text-anchor="middle"
                font-size="34" font-weight="bold"
                fill="#276b3c">PROYEKTONG KINIS</text>
            ${student(280, 390, "wave")}
            ${student(400, 390)}
            ${person(550, 390, "#398b50", "wave")}
            ${person(700, 390, "#d58a48")}
        `
    },

    {
        title: "Community Cleanup",
        caption: "Students, barangay officials, and residents work together. They collect garbage, segregate waste, and clean drainage areas while wearing appropriate protective equipment.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${person(250, 390, "#fff4e4", "bend")}
            ${person(440, 390, "#f2f1e8", "bend")}
            ${person(650, 390, "#318c55", "bend")}
            ${protectiveGear(250, 390)}
            ${protectiveGear(440, 390)}
            ${trash(310, 440)}
            ${trash(500, 440)}
            ${bin(760, 420, "#378d4d", "TRASH")}
            ${bin(830, 420, "#247ecb", "PLASTIC")}
        `
    },

    {
        title: "Proper Waste Collection",
        caption: "A garbage truck arrives every Tuesday and Thursday to collect properly segregated household waste. Residents follow the collection schedule.",
        draw: () => `
            ${sky()}
            ${neighborhood(false)}
            <g class="truck">
                <rect x="300" y="300" width="340" height="115"
                    rx="15" fill="#278c4e"
                    stroke="#14562e" stroke-width="5"/>
                <rect x="565" y="260" width="120" height="155"
                    rx="12" fill="#247e4b"/>
                <rect x="585" y="280" width="70" height="45"
                    fill="#b7e6ed" stroke="#23533b" stroke-width="4"/>
                <text x="465" y="360" text-anchor="middle"
                    fill="white" font-size="27"
                    font-weight="bold">GARBAGE</text>
                <circle cx="380" cy="420" r="25" fill="#252525"/>
                <circle cx="380" cy="420" r="11" fill="#aaa"/>
                <circle cx="590" cy="420" r="25" fill="#252525"/>
                <circle cx="590" cy="420" r="11" fill="#aaa"/>
            </g>
            ${bin(720, 390, "#247ecb", "PLASTIC")}
            ${bin(790, 390, "#3c9b54", "BIO")}
            ${bin(860, 390, "#d59d35", "OTHER")}
            ${person(230, 390, "#318c55")}
            <text x="490" y="180" text-anchor="middle"
                font-size="25" font-weight="bold" fill="#276b3c">
                EVERY TUESDAY & THURSDAY
            </text>
        `
    },

    {
        title: "Three-Month Transformation",
        caption: "The barangay gradually improves from the first month to the third month. Garbage piles disappear, streets become cleaner, and drainage canals are properly maintained.",
        draw: () => `
            ${sky()}
            ${neighborhood(false)}

            <rect x="40" y="75" width="260" height="65"
                rx="12" fill="#8b3e36"/>
            <text x="170" y="116" text-anchor="middle"
                fill="white" font-size="25" font-weight="bold">MONTH 1</text>

            <rect x="350" y="75" width="260" height="65"
                rx="12" fill="#c28a32"/>
            <text x="480" y="116" text-anchor="middle"
                fill="white" font-size="25" font-weight="bold">MONTH 2</text>

            <rect x="660" y="75" width="260" height="65"
                rx="12" fill="#318d4e"/>
            <text x="790" y="116" text-anchor="middle"
                fill="white" font-size="25" font-weight="bold">MONTH 3</text>

            <g transform="translate(50 165)">
                <rect width="260" height="170" rx="10"
                    fill="#b9a58b" stroke="#765d45" stroke-width="3"/>
                ${trash(65, 115)}
                ${trash(130, 125)}
                ${bottle(190, 120)}
                <text x="130" y="155" text-anchor="middle"
                    fill="#fff" font-size="16" font-weight="bold">
                    DIRTY STREETS
                </text>
            </g>

            <g transform="translate(350 165)">
                <rect width="260" height="170" rx="10"
                    fill="#b6c3a0" stroke="#71865f" stroke-width="3"/>
                ${trash(70, 120)}
                ${bottle(190, 120)}
                <text x="130" y="155" text-anchor="middle"
                    fill="#fff" font-size="16" font-weight="bold">
                    IMPROVING
                </text>
            </g>

            <g transform="translate(660 165)">
                <rect width="260" height="170" rx="10"
                    fill="#8fc78b" stroke="#418653" stroke-width="3"/>
                ${tree(130, 130)}
                <text x="130" y="155" text-anchor="middle"
                    fill="#fff" font-size="16" font-weight="bold">
                    CLEAN & MAINTAINED
                </text>
            </g>
        `
    },

    {
        title: "A Clean and Happy Community",
        caption: "The roads are clean, garbage is properly segregated, and drainage areas are maintained. Residents place their trash in proper bins and happily walk along clean streets.",
        draw: () => `
            ${sky()}
            ${neighborhood(false)}
            ${sign()}
            ${student(290, 390)}
            ${student(400, 390)}
            ${person(570, 390, "#318b50", "wave")}
            ${person(700, 390, "#e58a9a")}
            ${person(830, 390, "#dfaa65", "wave")}
            ${bin(740, 410, "#247ecb", "PLASTIC")}
            <text x="480" y="190" text-anchor="middle"
                font-size="37" font-weight="bold"
                fill="#21653a">MALINIS NA BARANGAY!</text>
        `
    }
];

const sceneStarts = [];
let accumulated = 0;

sceneDurations.forEach(duration => {
    sceneStarts.push(accumulated);
    accumulated += duration;
});

function showScene(index) {
    if (index === currentScene) return;

    currentScene = index;
    world.innerHTML = scenes[index].draw();

    title.textContent = scenes[index].title;
    caption.textContent = scenes[index].caption;
    count.textContent = `Scene ${index + 1} / ${scenes.length}`;
}

function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" + String(remaining).padStart(2, "0");
}

function getSceneIndex(time) {
    for (let i = sceneStarts.length - 1; i >= 0; i--) {
        if (time >= sceneStarts[i]) return i;
    }
    return 0;
}

function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = Math.min(time - lastTime, 100);
    lastTime = time;

    if (playing) {
        elapsed = Math.min(elapsed + delta, TOTAL_DURATION);

        if (elapsed >= TOTAL_DURATION) {
            playing = false;
            elapsed = TOTAL_DURATION;
            playButton.textContent = "▶ Replay";
        }

        const index = getSceneIndex(elapsed);
        showScene(index);
    }

    progress.style.width =
        `${(elapsed / TOTAL_DURATION) * 100}%`;

    timer.textContent = formatTime(elapsed);

    frame = requestAnimationFrame(animate);
}

playButton.addEventListener("click", () => {
    if (elapsed >= TOTAL_DURATION) {
        elapsed = 0;
        currentScene = -1;
    }

    playing = !playing;
    lastTime = 0;

    playButton.textContent = playing ? "Ⅱ Pause" : "▶ Play";
});

restartButton.addEventListener("click", () => {
    elapsed = 0;
    currentScene = -1;
    playing = true;
    lastTime = 0;

    playButton.textContent = "Ⅱ Pause";
    showScene(0);
    progress.style.width = "0%";
    timer.textContent = "00:00";
});

showScene(0);
frame = requestAnimationFrame(animate);
