
const world = document.getElementById("world");

const title = document.getElementById("sceneTitle");
const caption = document.getElementById("sceneCaption");
const count = document.getElementById("sceneCount");
const progress = document.getElementById("progressBar");
const timer = document.getElementById("timer");

const playButton = document.getElementById("playPause");
const restartButton = document.getElementById("restart");

const duration = 15000;
const totalDuration = duration * 9;

let elapsed = 0;
let playing = true;
let lastTime = 0;
let currentScene = -1;
let frame;

/* ---------- SVG DRAWING HELPERS ---------- */

function person(x, y, shirt = "#2785d5", hair = "#29201b",
                action = "walk", skin = "#eab18a") {

    const motion = action === "walk" ? "walk" : "";
    const bend = action === "bend" ? "bend" : "";
    const wave = action === "wave" ? "arm-right" : "";

    return `
    <g transform="translate(${x} ${y})">

        <!-- Legs -->
        <g class="${motion}">
            <path d="M-10 0 L-13 43 L-20 64"
                fill="none" stroke="#24344a"
                stroke-width="11" stroke-linecap="round"
                class="leg-left"/>

            <path d="M10 0 L14 43 L20 64"
                fill="none" stroke="#24344a"
                stroke-width="11" stroke-linecap="round"
                class="leg-right"/>

            <path d="M-25 64 L-10 64"
                stroke="#25201c" stroke-width="9"
                stroke-linecap="round"/>

            <path d="M14 64 L29 64"
                stroke="#25201c" stroke-width="9"
                stroke-linecap="round"/>
        </g>

        <!-- Arms -->
        <path d="M-15 -55 L-34 -20 L-28 2"
            fill="none" stroke="${skin}"
            stroke-width="10" stroke-linecap="round"
            class="arm-left"/>

        <path d="M15 -55 L34 -25 L38 -5"
            fill="none" stroke="${skin}"
            stroke-width="10" stroke-linecap="round"
            class="${wave}"/>

        <!-- Hands -->
        <circle cx="-28" cy="2" r="6" fill="${skin}"/>
        <circle cx="38" cy="-5" r="6" fill="${skin}"/>

        <!-- Shirt -->
        <path d="M-17 -61 Q0 -72 17 -61
                 L22 -12 Q0 -4 -22 -12 Z"
            fill="${shirt}" stroke="#273c32"
            stroke-width="2"/>

        <!-- School collar -->
        <path d="M-8 -62 L0 -52 L8 -62"
            fill="#fff" stroke="#bbb"/>

        <!-- Neck -->
        <rect x="-6" y="-76" width="12" height="17"
            rx="5" fill="${skin}"/>

        <!-- Head -->
        <g class="${bend}">
            <ellipse cx="0" cy="-91" rx="22" ry="26"
                fill="${skin}" stroke="#9e674e"
                stroke-width="1.5"/>

            <!-- Hair -->
            <path d="M-21 -94 Q-26 -123 0 -120
                     Q24 -121 23 -91
                     Q13 -107 0 -107
                     Q-12 -106 -21 -94"
                fill="${hair}"/>

            <!-- Ears -->
            <circle cx="-21" cy="-89" r="5" fill="${skin}"/>
            <circle cx="21" cy="-89" r="5" fill="${skin}"/>

            <!-- Eyes -->
            <ellipse cx="-8" cy="-91" rx="2.7" ry="4"
                fill="#25201e"/>
            <ellipse cx="8" cy="-91" rx="2.7" ry="4"
                fill="#25201e"/>

            <!-- Smile -->
            <path d="M-7 -78 Q0 -72 8 -78"
                fill="none" stroke="#803c32"
                stroke-width="2.5" stroke-linecap="round"/>
        </g>
    </g>`;
}

function student(x, y, action = "walk") {
    return `
    <g transform="translate(${x} ${y})">
        ${person(0, 0, "#f5f5ed", "#25201b", action)}

        <!-- School pants/skirt detail -->
        <path d="M-20 -12 L20 -12 L25 8 L-25 8 Z"
            fill="#172f5c"/>

        <!-- Backpack -->
        <rect x="15" y="-66" width="15" height="40"
            rx="6" fill="#d74743" stroke="#7e2525"
            stroke-width="2"/>
    </g>`;
}

function tree(x, y, scale = 1) {
    return `
    <g transform="translate(${x} ${y}) scale(${scale})">
        <rect x="-7" y="-40" width="14" height="65"
            fill="#80552e"/>
        <circle cx="0" cy="-55" r="32" fill="#318b45"/>
        <circle cx="-20" cy="-42" r="23" fill="#43a653"/>
        <circle cx="20" cy="-42" r="24" fill="#267c3b"/>
    </g>`;
}

function house(x, y, color = "#f0d4a8") {
    return `
    <g transform="translate(${x} ${y})">
        <rect x="0" y="0" width="180" height="120"
            fill="${color}" stroke="#865b43" stroke-width="3"/>
        <path d="M-12 0 L90 -65 L192 0 Z"
            fill="#a64e38" stroke="#71382e" stroke-width="3"/>
        <rect x="65" y="45" width="45" height="75"
            fill="#9a6042"/>
        <rect x="15" y="25" width="35" height="30"
            fill="#a8dded" stroke="#78533b" stroke-width="3"/>
        <rect x="125" y="25" width="35" height="30"
            fill="#a8dded" stroke="#78533b" stroke-width="3"/>
    </g>`;
}

function garbage(x, y) {
    return `
    <g transform="translate(${x} ${y})">
        <path d="M-12 -5 L12 -5 L9 12 L-9 12 Z"
            fill="#e7e7e7" stroke="#777" stroke-width="1.5"/>
        <path d="M-8 -5 L-5 -11 L6 -11 L9 -5"
            fill="none" stroke="#777" stroke-width="2"/>
    </g>`;
}

function bottle(x, y) {
    return `
    <g class="bottle" transform="translate(${x} ${y})">
        <path d="M-5 -12 L5 -12 L5 -6
                 Q12 0 9 14 L-9 14
                 Q-12 0 -5 -6 Z"
            fill="#69bde8" stroke="#24739b"
            stroke-width="2"/>
        <rect x="-4" y="-17" width="8" height="5"
            fill="#347fa3"/>
    </g>`;
}

function road(dirty = false) {
    return `
    <rect x="0" y="375" width="960" height="165"
        fill="${dirty ? "#9b9685" : "#858e91"}"/>
    <path d="M0 460 H960"
        stroke="#f4e8b5" stroke-width="4"
        stroke-dasharray="45 30"/>
    ${dirty ? `
        ${garbage(160,420)}
        ${garbage(400,470)}
        ${garbage(690,430)}
        ${bottle(800,410)}
    ` : ""}
    `;
}

function sky(isRain = false) {
    return `
    <rect width="960" height="540"
        fill="${isRain ? "#526476" : "#83c9ef"}"/>
    ${isRain ? "" : `
        <circle cx="820" cy="75" r="42" fill="#ffd44d"/>
        <g fill="#fff">
            <ellipse cx="200" cy="95" rx="65" ry="20"/>
            <ellipse cx="245" cy="90" rx="45" ry="24"/>
            <ellipse cx="510" cy="70" rx="65" ry="20"/>
        </g>
    `}
    `;
}

function neighborhood(dirty = false) {
    return `
        ${house(90, 260)}
        ${house(680, 260, "#e8c9a0")}
        ${tree(55, 370, 1.2)}
        ${tree(900, 370, 1.1)}
        ${road(dirty)}
    `;
}

function rain() {
    let drops = "";

    for (let i = 0; i < 55; i++) {
        const x = (i * 83) % 960;
        const y = (i * 47) % 500;

        drops += `
        <line class="rain"
            x1="${x}" y1="${y}"
            x2="${x-8}" y2="${y+24}"
            stroke="#c9edff" stroke-width="2"/>
        `;
    }

    return drops;
}

function titleSign() {
    return `
    <g transform="translate(35 170)">
        <rect width="180" height="75"
            rx="5" fill="#fff7dc"
            stroke="#65432c" stroke-width="5"/>
        <text x="90" y="31" text-anchor="middle"
            font-size="22" font-weight="bold"
            fill="#333">BARANGAY</text>
        <text x="90" y="57" text-anchor="middle"
            font-size="24" font-weight="bold"
            fill="#333">SAN ISIDRO</text>
    </g>`;
}

/* ---------- SCENE DRAWINGS ---------- */

const scenes = [

    {
        title: "A Sunny Morning",
        caption: "A sunny morning in Barangay San Isidro. Children walk to school while neighbors greet one another.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${titleSign()}
            ${student(280, 385)}
            ${student(390, 395)}
            ${student(500, 380)}
            ${person(740, 380, "#328b55", "#29201b", "wave")}
            ${person(835, 380, "#e88a9a", "#40251c", "walk")}
        `
    },

    {
        title: "Improper Waste Disposal",
        caption: "Some residents throw plastic bottles and food wrappers onto the streets.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${person(400, 385, "#7358a1", "#29201b", "wave")}
            ${bottle(450, 270)}
            ${garbage(540, 410)}
            ${garbage(630, 430)}
            ${person(760, 385, "#e88a9a")}
            ${titleSign()}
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
            ${garbage(350, 420)}
            ${garbage(450, 425)}
            ${bottle(550, 425)}
            <path d="M290 445 Q400 420 500 445 T670 445"
                fill="none" stroke="#60472e" stroke-width="10"/>
        `
    },

    {
        title: "Heavy Rain and Flooding",
        caption: "Heavy rain falls. Because the drainage is blocked, water rises on the streets and garbage floats along the road.",
        draw: () => `
            ${sky(true)}
            ${neighborhood(true)}
            <g fill="#303d4b">
                <ellipse cx="300" cy="80" rx="130" ry="48"/>
                <ellipse cx="420" cy="85" rx="120" ry="55"/>
                <ellipse cx="600" cy="70" rx="130" ry="50"/>
            </g>
            ${rain()}
            <rect class="water" x="0" y="425" width="960"
                height="115" fill="#4c9dbd" opacity=".8"/>
            ${bottle(350, 430)}
            ${garbage(550, 460)}
        `
    },

    {
        title: "Proyektong Kinis",
        caption: "After the rain, students invite barangay officials and residents to join their community cleanup.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            <rect x="320" y="170" width="350" height="65"
                rx="8" fill="#fff4d4"
                stroke="#36844d" stroke-width="5"/>
            <text x="495" y="212" text-anchor="middle"
                font-size="34" font-weight="bold"
                fill="#276b3c">PROYEKTONG KINIS</text>
            ${student(280, 390, "wave")}
            ${student(400, 390)}
            ${person(550, 390, "#398b50", "#30221b", "wave")}
            ${person(700, 390, "#d58a48")}
        `
    },

    {
        title: "Community Cleanup",
        caption: "Students and residents collect garbage and clear drainage areas using appropriate protective equipment.",
        draw: () => `
            ${sky()}
            ${neighborhood(true)}
            ${person(250, 390, "#fff4e4", "#29201b", "bend")}
            ${person(440, 390, "#f2f1e8", "#29201b", "bend")}
            ${person(650, 390, "#318c55", "#29201b", "bend")}
            ${garbage(310, 440)}
            ${garbage(500, 440)}
            <path d="M200 465 H730"
                stroke="#444" stroke-width="8"/>
            <rect x="760" y="420" width="65" height="70"
                rx="8" fill="#378d4d"/>
            <text x="792" y="462" text-anchor="middle"
                font-size="14" fill="white">TRASH</text>
        `
    },

    {
        title: "Proper Waste Collection",
        caption: "A garbage truck arrives every Tuesday and Thursday to collect properly segregated household waste.",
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
            <rect x="720" y="390" width="55" height="80"
                fill="#247ecb"/>
            <rect x="790" y="390" width="55" height="80"
                fill="#3c9b54"/>
            <rect x="860" y="390" width="55" height="80"
                fill="#d59d35"/>
            ${person(230, 390, "#318c55")}
        `
    },

    {
        title: "Three-Month Transformation",
        caption: "From the first month to the third month, garbage piles disappear and drainage canals become properly maintained.",
        draw: () => `
            ${sky()}
            ${neighborhood(false)}
            <g>
                <rect x="50" y="80" width="240" height="55"
                    rx="12" fill="#8b3e36"/>
                <text x="170" y="117" text-anchor="middle"
                    fill="white" font-size="25"
                    font-weight="bold">MONTH 1</text>
                <rect x="360" y="80" width="240" height="55"
                    rx="12" fill="#c28a32"/>
                <text x="480" y="117" text-anchor="middle"
                    fill="white" font-size="25"
                    font-weight="bold">MONTH 2</text>
                <rect x="670" y="80" width="240" height="55"
                    rx="12" fill="#318d4e"/>
                <text x="790" y="117" text-anchor="middle"
                    fill="white" font-size="25"
                    font-weight="bold">MONTH 3</text>
            </g>
            <path d="M80 450 H880"
                stroke="#fff" stroke-width="6"/>
            ${tree(300, 375, 1.1)}
            ${tree(650, 375, 1.1)}
        `
    },

    {
        title: "A Clean and Happy Community",
        caption: "The roads are clean, garbage is properly segregated, and residents happily walk along the clean streets.",
        draw: () => `
            ${sky()}
            ${neighborhood(false)}
            ${titleSign()}
            ${student(290, 390, "walk")}
            ${student(400, 390, "walk")}
            ${person(570, 390, "#318b50", "#29201b", "wave")}
            ${person(700, 390, "#e58a9a", "#40251c", "walk")}
            ${person(830, 390, "#dfaa65", "#29201b", "wave")}
            <text x="480" y="190" text-anchor="middle"
                font-size="37" font-weight="bold"
                fill="#21653a">MALINIS NA BARANGAY!</text>
        `
    }
];

/* ---------- SCENE CONTROLLER ---------- */

function showScene(index) {
    currentScene = index;

    world.innerHTML = scenes[index].draw();

    title.textContent = scenes[index].title;
    caption.textContent = scenes[index].caption;

    count.textContent =
        `Scene ${index + 1} / ${scenes.length}`;
}

function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" + String(remaining).padStart(2, "0");
}

function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = Math.min(time - lastTime, 100);
    lastTime = time;

    if (playing) {
        elapsed += delta;

        if (elapsed >= totalDuration) {
            elapsed = totalDuration;
            playing = false;
            playButton.textContent = "▶ Replay";
        }

        const index = Math.min(
            Math.floor(elapsed / duration),
            scenes.length - 1
        );

        if (index !== currentScene) {
            showScene(index);
        }

        progress.style.width =
            (elapsed / totalDuration * 100) + "%";

        timer.textContent =
            formatTime(elapsed) + " / " +
            formatTime(totalDuration);
    }

    frame = requestAnimationFrame(animate);
}

/* ---------- BUTTONS ---------- */

playButton.addEventListener("click", () => {
    if (elapsed >= totalDuration) {
        restart();
        return;
    }

    playing = !playing;

    playButton.textContent =
        playing ? "❚❚ Pause" : "▶ Play";

    lastTime = 0;
});

function restart() {
    cancelAnimationFrame(frame);

    elapsed = 0;
    lastTime = 0;
    playing = true;

    showScene(0);

    progress.style.width = "0%";
    timer.textContent = "00:00 / 02:15";
    playButton.textContent = "❚❚ Pause";

    frame = requestAnimationFrame(animate);
}

restartButton.addEventListener("click", restart);

/* START MOVIE */

showScene(0);
frame = requestAnimationFrame(animate);
