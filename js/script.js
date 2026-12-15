const powerScreen = document.getElementById('powerScreen');
const powerButton = document.getElementById('powerButton');
const bootScreen = document.getElementById('bootScreen');
const bootProgress = document.getElementById('bootProgress');
const desktop = document.getElementById('desktop');
const startButton = document.getElementById('startButton');
const startMenu = document.getElementById('startMenu');
const appWindowTemplate = document.getElementById('appWindowTemplate');
const taskbarWindows = document.getElementById('taskbarWindows');
const clock = document.getElementById('clock');
const binaryWallpaper = document.getElementById('binaryWallpaper');
const virusTransition = document.getElementById('virusTransition');
const virusTransitionLog = document.getElementById('virusTransitionLog');

const soundFiles = {
    startup: 'startup.mp3',
    menuPopup: 'menu popup.mp3',
    menuCommand: 'menu command.mp3',
    minimize: 'minimize.mp3',
    maximize: 'maximize.mp3',
    restoreDown: 'restore down.mp3',
    restoreUp: 'restore up.mp3',
    exitWindows: 'exit windows.mp3',
    asterisk: 'asterisk.mp3',
    exclamation: 'exclamation.mp3',
    criticalStop: 'critical stop.mp3',
    programError: 'program error.mp3'
};
const fallbackTones = {
    startup: [[392, 0.12], [523, 0.12], [659, 0.24]],
    menuPopup: [[740, 0.07]],
    menuCommand: [[620, 0.06]],
    minimize: [[660, 0.08], [440, 0.09]],
    maximize: [[440, 0.08], [660, 0.11]],
    restoreDown: [[660, 0.08], [440, 0.09]],
    restoreUp: [[440, 0.08], [660, 0.11]],
    exitWindows: [[659, 0.12], [523, 0.13], [392, 0.25]],
    asterisk: [[700, 0.08], [880, 0.12]],
    exclamation: [[620, 0.12], [480, 0.15]],
    criticalStop: [[330, 0.15], [220, 0.2]],
    programError: [[420, 0.1], [320, 0.12], [240, 0.15]]
};
const soundPlayers = new Map();
const reportedSoundErrors = new Set();
const virusMusic = document.getElementById('virusMusic');
virusMusic.volume = 0.5;
let soundContext = null;

const appNames = {
    evolution: '🧬 1 · Máquinas del tiempo',
    numbers: '🔢 2 · Bit a bit',
    hardware: '🧩 3 · Arma tu PC',
    cpu: '⚙️ 4 · CPU en acción',
    storage: '🛡️ 5 · Rescate de datos',
    systems: '💻 6 · Dentro del SO',
    mines: '💣 7 · Buscaminas',
    pacman: '🐍 8 · Snake',
    virus: '☣️ 9 · NO ABRIR.exe'
};

const taskbarLabels = {
    evolution: 'Generaciones',
    numbers: 'Bit a bit',
    hardware: 'Hardware',
    cpu: 'CPU',
    storage: 'Respaldo',
    systems: 'SO',
    mines: 'Minas',
    pacman: 'Snake',
    virus: 'NO ABRIR.exe'
};

const appIcons = {
    evolution: '🧬',
    numbers: '🔢',
    hardware: '🧩',
    cpu: '⚙️',
    storage: '🛡️',
    systems: '💻',
    mines: '💣',
    pacman: '🐍',
    virus: '☣️'
};

const mineGames = new Map();
const pacmanGames = new Map();
const virusQuestions = [
    { pillar: 'Pilar 1 · Arquitecturas', question: '¿Qué arquitectura comparte el bus para instrucciones y datos?', answers: ['Harvard', 'Von Neumann', 'Pipeline'], correct: 1, explanation: '¡Von Neumann comparte la ruta!' },
    { pillar: 'Pilar 2 · Sistemas numéricos', question: '¿Cuántos bits hay en un byte?', answers: ['4', '8', '16'], correct: 1, explanation: '¡Ocho bits: byte superado!' },
    { pillar: 'Pilar 3 · Hardware', question: '¿Qué componente conecta CPU, memoria y periféricos?', answers: ['Placa madre', 'Disipador', 'Carcasa'], correct: 0, explanation: '¡La placa madre conecta el equipo!' },
    { pillar: 'Pilar 4 · CPU', question: '¿Qué unidad realiza operaciones aritméticas y lógicas?', answers: ['ALU', 'MAR', 'SSD'], correct: 0, explanation: '¡La ALU hace los cálculos!' },
    { pillar: 'Pilar 5 · Respaldo', question: 'En la regla 3-2-1, ¿qué indica el “1” final de esa secuencia?', answers: ['Una copia fuera del sitio', 'Un solo archivo', 'Un disco sin formato'], correct: 0, explanation: '¡Una copia fuera del sitio, a salvo!' },
    { pillar: 'Pilar 6 · Sistemas operativos', question: '¿Qué es un proceso?', answers: ['Un programa en ejecución', 'Un archivo comprimido', 'Una pieza física de RAM'], correct: 0, explanation: '¡Un programa en plena acción!' },
    { pillar: 'Pilar 2 · Sistemas numéricos', question: '¿Qué dígitos se usan en el sistema hexadecimal después del 9?', answers: ['A–F', 'G–L', '0–5'], correct: 0, explanation: '¡Hexadecimal llega hasta la F!' },
    { pillar: 'Pilar 4 · Memoria', question: '¿Qué registro guarda la dirección de memoria que se va a consultar?', answers: ['MAR', 'IR', 'Acumulador'], correct: 0, explanation: '¡El MAR guarda direcciones!' },
    { pillar: 'Pilar 1 · Arquitecturas', question: '¿Qué distingue principalmente a Harvard?', answers: ['Buses separados para instrucciones y datos', 'Un único bus para todo', 'No utiliza memoria'], correct: 0, explanation: '¡Harvard separa los buses!' },
    { pillar: 'Pilar 3 · Hardware', question: '¿Qué suele usar un SSD M.2 NVMe para comunicarse?', answers: ['PCI Express', 'HDMI', 'Bluetooth'], correct: 0, explanation: '¡NVMe viaja por PCIe!' },
    { pillar: 'Pilar 4 · Memoria', question: '¿Qué memoria suele estar más cerca de la CPU y ser más rápida?', answers: ['Caché', 'Disco duro', 'Memoria USB'], correct: 0, explanation: '¡La caché vive cerquita de la CPU!' },
    { pillar: 'Pilar 5 · Respaldo', question: '¿Para qué sirve comparar checksums de un respaldo?', answers: ['Detectar cambios o corrupción', 'Aumentar su capacidad', 'Acelerar el procesador'], correct: 0, explanation: '¡El checksum detecta cambios!' },
    { pillar: 'Pilar 6 · Sistemas operativos', question: '¿Qué componente del sistema operativo gestiona recursos centrales?', answers: ['Kernel', 'Papelera', 'Explorador de archivos'], correct: 0, explanation: '¡El kernel organiza los recursos!' },
    { pillar: 'Pilar 3 · Buses', question: 'Si el bus transporta más bits por ciclo, ¿qué puede aumentar?', answers: ['El ancho de banda potencial', 'La capacidad del SSD', 'La frecuencia del monitor'], correct: 0, explanation: '¡Más bits, más datos por viaje!' }
];
const generations = [
    { year: '1940–1956', name: 'Primera generación', tech: 'Válvulas de vacío', memory: 'Tambores magnéticos y tarjetas perforadas', software: 'Lenguaje máquina; equipos enormes y especializados', emoji: '💡' },
    { year: '1956–1963', name: 'Segunda generación', tech: 'Transistores', memory: 'Núcleos magnéticos', software: 'Ensamblador y primeros lenguajes de alto nivel', emoji: '📻' },
    { year: '1964–1971', name: 'Tercera generación', tech: 'Circuitos integrados', memory: 'Memoria de semiconductores', software: 'Sistemas operativos y multiprogramación', emoji: '🧩' },
    { year: '1971–1980s', name: 'Cuarta generación', tech: 'Microprocesadores y VLSI', memory: 'RAM y almacenamiento magnético', software: 'Computadoras personales, interfaces y redes', emoji: '🖥️' },
    { year: 'Hoy y mañana', name: 'Tendencias actuales', tech: 'Chips multinúcleo, aceleradores y qubits experimentales', memory: 'Memoria de semiconductores y estados cuánticos', software: 'IA, nube y algoritmos cuánticos en desarrollo', emoji: '⚛️' }
];

const cpuSteps = [
    { name: 'FETCH · buscar', unit: 'La Unidad de Control lee la dirección que guarda el PC.', registers: 'PC → MAR → RAM → MDR → IR', values: 'PC: 100 · MAR: 100 · MDR: ADD 5, 3 · IR: ADD 5, 3' },
    { name: 'DECODE · interpretar', unit: 'La UC decodifica ADD y prepara los operandos para la ALU.', registers: 'IR → Unidad de Control', values: 'PC: 101 · IR: ADD 5, 3 · UC: operación suma' },
    { name: 'EXECUTE · calcular', unit: 'La ALU recibe 5 y 3; la suma binaria produce 8.', registers: 'Registros → ALU → Acumulador', values: 'ALU: 5 + 3 · Acumulador: 8 · Flags: Z=0' },
    { name: 'STORE · guardar', unit: 'El resultado se escribe en la dirección de destino de la RAM.', registers: 'Acumulador → MDR → MAR → RAM', values: 'MAR: 200 · MDR: 8 · RAM[200]: 8' }
];

const diagnosisCases = {
    boot: {
        title: 'El equipo enciende, pero no completa el POST.',
        answers: ['Instalar más espacio en disco', 'Comprobar alimentación, RAM y códigos/beeps de POST', 'Cambiar el fondo de pantalla'],
        correct: 1,
        explanation: 'El POST comprueba componentes esenciales antes de cargar el SO. Empieza por alimentación y memoria; los códigos del firmware ayudan a aislar el componente.'
    },
    ssd: {
        title: 'Un SSD desgastado pierde fiabilidad tras muchas escrituras.',
        answers: ['Desactivar el wear leveling', 'Revisar salud y respaldar; reemplazar la unidad degradada', 'Desfragmentarlo cada hora'],
        correct: 1,
        explanation: 'El wear leveling distribuye escrituras entre celdas NAND. Si la unidad está degradada, prioriza respaldar y sustituirla; desfragmentar no recupera celdas.'
    },
    bus: {
        title: 'CPU y periféricos esperan durante transferencias por un bus compartido.',
        answers: ['Reducir la resolución del monitor', 'Revisar contención, ancho/frecuencia del bus y rutas de E/S', 'Cambiar el formato del disco'],
        correct: 1,
        explanation: 'Un bus compartido puede serializar solicitudes. Analiza su ancho de banda y la contención; buses dedicados o más capacidad de transferencia pueden aliviarla.'
    },
    memory: {
        title: 'Una estación de render tarda; la RAM está en single channel y casi llena.',
        answers: ['Añadir RAM compatible en dual channel y verificar capacidad', 'Cambiar a una fuente de más vatios sin revisar', 'Desactivar la memoria virtual'],
        correct: 0,
        explanation: 'La capacidad insuficiente provoca paginación y un solo canal reduce el ancho de banda disponible. Amplía con módulos compatibles en canales emparejados.'
    }
};

let isStarting = false;
let generationIndex = 0;
let cpuStepIndex = 0;
let windowSpawnIndex = 0;
let activeWindow = null;
let appContent = null;
let dragState = null;
let resizeState = null;
let clockTimer;
let binaryWallpaperTimer;
let virusTransitionTimers = [];
let virusQuestionTimer;
let virusState;
const virusInertStates = new Map();
const restoredBounds = new WeakMap();

function playSound(name) {
    const file = soundFiles[name];
    if (!file) throw new Error(`Sonido no configurado: ${name}`);

    let player = soundPlayers.get(name);
    if (!player) {
        player = new Audio(new URL(`assets/${encodeURI(file)}`, document.baseURI).href);
        player.preload = 'auto';
        player.volume = 0.35;
        soundPlayers.set(name, player);
    }

    player.pause();
    player.currentTime = 0;
    player.play().catch((error) => {
        if (error.name === 'AbortError') return;
        if (!reportedSoundErrors.has(name)) {
            reportedSoundErrors.add(name);
            console.warn(`No se pudo reproducir assets/${file}; se usará el sonido alternativo.`, error);
        }
        playFallbackSound(name);
    });
}

function startBinaryWallpaper() {
    window.clearInterval(binaryWallpaperTimer);
    const renderBits = () => {
        const columns = Math.ceil(window.innerWidth / 18);
        const rows = Math.ceil(window.innerHeight / 14) + 2;
        binaryWallpaper.replaceChildren(...Array.from({ length: columns }, () => {
            const column = document.createElement('span');
            column.textContent = Array.from({ length: rows }, () => Math.random() < 0.5 ? '0' : '1').join('\n');
            return column;
        }));
    };
    desktop.classList.add('is-virus-running');
    renderBits();
    binaryWallpaperTimer = window.setInterval(renderBits, 550);
}

function stopBinaryWallpaper() {
    window.clearInterval(binaryWallpaperTimer);
    binaryWallpaper.replaceChildren();
    desktop.classList.remove('is-virus-running');
}

function playFallbackSound(name) {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
        if (!reportedSoundErrors.has(name)) {
            reportedSoundErrors.add(name);
            console.warn('Web Audio API no está disponible; no se pudo reproducir el sonido.');
        }
        return;
    }

    if (!soundContext) soundContext = new AudioContextConstructor();
    const playSequence = () => {
        let startAt = soundContext.currentTime + 0.01;
        fallbackTones[name].forEach(([frequency, duration]) => {
            const oscillator = soundContext.createOscillator();
            const gain = soundContext.createGain();
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(frequency, startAt);
            gain.gain.setValueAtTime(0.0001, startAt);
            gain.gain.exponentialRampToValueAtTime(0.1, startAt + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
            oscillator.connect(gain);
            gain.connect(soundContext.destination);
            oscillator.start(startAt);
            oscillator.stop(startAt + duration + 0.01);
            startAt += duration + 0.035;
        });
    };

    if (soundContext.state === 'suspended') {
        soundContext.resume().then(playSequence).catch((error) => {
            console.error('No se pudo iniciar el audio alternativo.', error);
        });
        return;
    }
    playSequence();
}

powerButton.addEventListener('click', startSystem);

function startSystem() {
    if (isStarting) return;
    isStarting = true;
    playSound('startup');
    powerButton.disabled = true;
    powerScreen.classList.add('is-starting');
    window.setTimeout(() => {
        powerScreen.hidden = true;
        bootScreen.hidden = false;
        bootProgress.addEventListener('animationend', finishBoot, { once: true });
        window.setTimeout(finishBoot, 2800);
    }, 350);
}
function finishBoot() {
    if (!desktop.hidden) return;
    bootScreen.hidden = true;
    desktop.hidden = false;
    updateClock();
    clockTimer = window.setInterval(updateClock, 30_000);
}

function updateClock() {
    clock.textContent = new Intl.DateTimeFormat('es', { hour: '2-digit', minute: '2-digit' }).format(new Date());
}

function closeStartMenu() {
    startMenu.hidden = true;
    startButton.setAttribute('aria-expanded', 'false');
}

function openApp(appId) {
    if (!Object.prototype.hasOwnProperty.call(appNames, appId)) return;
    if ((desktop.classList.contains('is-virus-running') || desktop.classList.contains('is-virus-transitioning')) && appId !== 'virus') return;
    playSound('menuCommand');
    let appWindow = desktop.querySelector(`.app-window[data-app-window="${appId}"]`);
    if (!appWindow) {
        appWindow = appWindowTemplate.content.firstElementChild.cloneNode(true);
        appWindow.id = `appWindow-${appId}`;
        appWindow.dataset.appWindow = appId;
        if (appId === 'virus') {
            appWindow.setAttribute('role', 'dialog');
            appWindow.setAttribute('aria-modal', 'true');
            appWindow.tabIndex = -1;
        }
        const title = appWindow.querySelector('.window-title');
        title.id = `appTitle-${appId}`;
        title.textContent = appNames[appId];
        appWindow.setAttribute('aria-labelledby', title.id);
        appContent = appWindow.querySelector('.app-content');
        appContent.id = `appContent-${appId}`;
        appContent.innerHTML = renderApp(appId);
        desktop.appendChild(appWindow);
        appWindow.hidden = false;
        positionWindow(appWindow);
        bindAppWindow(appWindow, appId);
        addTaskbarButton(appId);
        initializeApp(appId);
    } else {
        appWindow.hidden = false;
        appContent = appWindow.querySelector('.app-content');
    }

    activateWindow(appWindow);
    closeStartMenu();
}

function initializeApp(appId) {
    if (appId === 'evolution') renderGeneration();
    if (appId === 'cpu') {
        renderCpuStep();
        calculateMemory();
    }
    if (appId === 'hardware') {
        validateHardware();
        calculateBandwidth();
    }
    if (appId === 'numbers') renderBoolean();
    if (appId === 'storage') initStorageApp();
    if (appId === 'systems') updateOsRecommendation();
    if (appId === 'mines') initMinesGame();
    if (appId === 'pacman') initPacmanGame();
    if (appId === 'virus') startVirusSimulation();
}

function bindAppWindow(appWindow, appId) {
    const content = appWindow.querySelector('.app-content');
    appWindow.addEventListener('pointerdown', () => activateWindow(appWindow));
    appWindow.querySelector('[data-minimize-window]').addEventListener('click', () => minimizeWindow(appWindow));
    appWindow.querySelector('[data-toggle-maximize]').addEventListener('click', () => toggleMaximize(appWindow));
    appWindow.querySelector('[data-close-app]').addEventListener('click', () => closeApp(appWindow));
    content.addEventListener('click', (event) => {
        activateWindow(appWindow);
        appContent = content;
        handleAppClick(event);
    });
    content.addEventListener('change', (event) => {
        activateWindow(appWindow);
        appContent = content;
        handleAppChange(event);
    });
    content.addEventListener('input', (event) => {
        activateWindow(appWindow);
        appContent = content;
        handleAppInput(event);
    });
    content.addEventListener('contextmenu', (event) => {
        const cell = event.target.closest('[data-action="mine-cell"]');
        if (!cell) return;
        event.preventDefault();
        activateWindow(appWindow);
        appContent = content;
        toggleMineFlag(Number(cell.dataset.index));
    });
}

function positionWindow(appWindow) {
    const width = appWindow.offsetWidth;
    const height = appWindow.offsetHeight;
    const offset = windowSpawnIndex * (window.innerWidth < 650 ? 12 : 28);
    const left = Math.min((window.innerWidth - width) / 2 + offset, window.innerWidth - width);
    const top = Math.min((window.innerHeight - height - 42) / 2 + offset, window.innerHeight - height - 42);
    appWindow.style.left = `${Math.max(0, left)}px`;
    appWindow.style.top = `${Math.max(0, top)}px`;
    appWindow.style.transform = 'none';
    windowSpawnIndex += 1;
}

function addTaskbarButton(appId) {
    const button = document.createElement('button');
    button.className = 'taskbar-window-button';
    button.type = 'button';
    button.dataset.taskWindow = appId;
    button.setAttribute('aria-label', `Mostrar u ocultar ${appNames[appId]}`);
    button.setAttribute('aria-pressed', 'false');
    const icon = document.createElement('span');
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = appIcons[appId];
    const label = document.createElement('span');
    label.textContent = taskbarLabels[appId];
    button.append(icon, label);
    taskbarWindows.appendChild(button);
}

function activateWindow(appWindow) {
    if (!appWindow || appWindow.hidden) return;
    if (activeWindow && activeWindow !== appWindow) stopSnakeGame(activeWindow.dataset.appWindow);
    activeWindow = appWindow;
    appContent = appWindow.querySelector('.app-content');
    const backgroundWindows = [...desktop.querySelectorAll('.app-window:not([hidden])')]
        .filter((window) => window !== appWindow)
        .sort((a, b) => Number(a.style.zIndex) - Number(b.style.zIndex));
    backgroundWindows.forEach((window, index) => {
        window.style.zIndex = String(index + 1);
    });
    appWindow.style.zIndex = String(backgroundWindows.length + 1);
    taskbarWindows.querySelectorAll('[data-task-window]').forEach((button) => {
        const isActive = button.dataset.taskWindow === appWindow.dataset.appWindow;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

function minimizeWindow(appWindow) {
    if (!appWindow || appWindow.hidden) return;
    playSound('minimize');
    appWindow.hidden = true;
    stopSnakeGame(appWindow.dataset.appWindow);
    const taskbarButton = taskbarWindows.querySelector(`[data-task-window="${appWindow.dataset.appWindow}"]`);
    if (taskbarButton) {
        taskbarButton.classList.remove('is-active');
        taskbarButton.setAttribute('aria-pressed', 'false');
    }
    if (activeWindow !== appWindow) return;
    activeWindow = null;
    appContent = null;
    const remaining = [...desktop.querySelectorAll('.app-window:not([hidden])')];
    if (remaining.length) {
        const nextWindow = remaining.sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
        activateWindow(nextWindow);
    }
}

function toggleMaximize(appWindow) {
    if (!appWindow) return;
    const button = appWindow.querySelector('[data-toggle-maximize]');
    if (appWindow.classList.contains('is-maximized')) {
        playSound('restoreDown');
        const bounds = restoredBounds.get(appWindow);
        if (bounds) {
            appWindow.style.left = bounds.left;
            appWindow.style.top = bounds.top;
            appWindow.style.width = bounds.width;
            appWindow.style.height = bounds.height;
            appWindow.style.transform = bounds.transform;
        }
        appWindow.classList.remove('is-maximized');
        button.textContent = '□';
        button.setAttribute('aria-label', 'Maximizar ventana');
        button.title = 'Maximizar';
        button.setAttribute('aria-pressed', 'false');
    } else {
        playSound('maximize');
        restoredBounds.set(appWindow, {
            left: appWindow.style.left,
            top: appWindow.style.top,
            width: appWindow.style.width,
            height: appWindow.style.height,
            transform: appWindow.style.transform
        });
        appWindow.style.left = '0px';
        appWindow.style.top = '0px';
        appWindow.style.width = '100vw';
        appWindow.style.height = '100dvh';
        appWindow.style.transform = 'none';
        appWindow.classList.add('is-maximized');
        button.textContent = '❐';
        button.setAttribute('aria-label', 'Restaurar ventana');
        button.title = 'Restaurar';
        button.setAttribute('aria-pressed', 'true');
    }
    activateWindow(appWindow);
}

function closeApp(appWindow) {
    if (!appWindow) return;
    const appId = appWindow.dataset.appWindow;
    if (appId === 'virus') {
        stopVirusTransition();
        stopVirusQuestionTimer();
        stopVirusMusic();
        setVirusInteractionLock(false);
        stopBinaryWallpaper();
        desktop.classList.remove('is-virus-running', 'is-virus-transitioning', 'is-virus-entering', 'is-virus-corrupted', 'is-virus-critical');
        desktop.querySelectorAll('.desktop-icon.is-virus-damaged').forEach((icon) => icon.classList.remove('is-virus-damaged'));
    }
    stopSnakeGame(appId);
    const taskbarButton = taskbarWindows.querySelector(`[data-task-window="${appId}"]`);
    if (taskbarButton) taskbarButton.remove();
    appWindow.remove();
    if (activeWindow === appWindow) {
        activeWindow = null;
        appContent = null;
        const remaining = [...desktop.querySelectorAll('.app-window:not([hidden])')];
        if (remaining.length) activateWindow(remaining.sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0]);
    }
}

taskbarWindows.addEventListener('click', (event) => {
    if (desktop.classList.contains('is-virus-running')) return;
    const button = event.target.closest('[data-task-window]');
    if (!button) return;
    const appWindow = desktop.querySelector(`.app-window[data-app-window="${button.dataset.taskWindow}"]`);
    if (!appWindow) return;
    if (activeWindow === appWindow && !appWindow.hidden) {
        minimizeWindow(appWindow);
        return;
    }
    if (appWindow.hidden) playSound('restoreUp');
    appWindow.hidden = false;
    activateWindow(appWindow);
});

desktop.addEventListener('pointerdown', (event) => {
    const resizeHandle = event.target.closest('[data-resize-window]');
    if (resizeHandle) {
        const appWindow = resizeHandle.closest('.app-window');
        if (appWindow.classList.contains('is-maximized')) return;
        const bounds = appWindow.getBoundingClientRect();
        activateWindow(appWindow);
        resizeState = {
            appWindow,
            pointerId: event.pointerId,
            edges: resizeHandle.dataset.resizeWindow,
            startX: event.clientX,
            startY: event.clientY,
            left: bounds.left,
            top: bounds.top,
            width: bounds.width,
            height: bounds.height
        };
        resizeHandle.setPointerCapture(event.pointerId);
        event.preventDefault();
        return;
    }

    const titlebar = event.target.closest('.window-titlebar');
    if (!titlebar || event.target.closest('.window-control')) return;
    const appWindow = titlebar.closest('.app-window');
    let bounds = appWindow.getBoundingClientRect();
    activateWindow(appWindow);
    if (appWindow.classList.contains('is-maximized')) {
        const horizontalRatio = (event.clientX - bounds.left) / bounds.width;
        const verticalOffset = Math.min(event.clientY - bounds.top, titlebar.offsetHeight - 4);
        toggleMaximize(appWindow);
        bounds = appWindow.getBoundingClientRect();
        const offsetX = Math.min(bounds.width - 32, Math.max(32, bounds.width * horizontalRatio));
        const minLeft = Math.min(0, 80 - bounds.width);
        const maxLeft = window.innerWidth - 80;
        const left = Math.max(minLeft, Math.min(event.clientX - offsetX, maxLeft));
        const maxTop = Math.max(0, window.innerHeight - titlebar.offsetHeight);
        const top = Math.max(0, Math.min(event.clientY - verticalOffset, maxTop));
        appWindow.style.left = `${left}px`;
        appWindow.style.top = `${top}px`;
        bounds = appWindow.getBoundingClientRect();
    }
    appWindow.style.transform = 'none';
    appWindow.style.left = `${bounds.left}px`;
    appWindow.style.top = `${bounds.top}px`;
    dragState = {
        appWindow,
        pointerId: event.pointerId,
        offsetX: event.clientX - bounds.left,
        offsetY: event.clientY - bounds.top,
        titlebarHeight: titlebar.offsetHeight
    };
    titlebar.setPointerCapture(event.pointerId);
    event.preventDefault();
});

desktop.addEventListener('pointermove', (event) => {
    if (resizeState && resizeState.pointerId === event.pointerId) {
        const minWidth = Math.min(320, window.innerWidth);
        const minHeight = Math.min(200, window.innerHeight);
        const deltaX = event.clientX - resizeState.startX;
        const deltaY = event.clientY - resizeState.startY;
        let left = resizeState.left;
        let top = resizeState.top;
        let width = resizeState.width;
        let height = resizeState.height;

        if (resizeState.edges.includes('e')) {
            const maxWidth = Math.max(minWidth, window.innerWidth - Math.max(0, left));
            width = Math.max(minWidth, Math.min(resizeState.width + deltaX, maxWidth));
        } else if (resizeState.edges.includes('w')) {
            const right = resizeState.left + resizeState.width;
            width = Math.max(minWidth, resizeState.width - deltaX);
            const maxWidth = Math.max(minWidth, Math.min(window.innerWidth, right));
            width = Math.min(width, maxWidth);
            left = right - width;
        }

        if (resizeState.edges.includes('s')) {
            const maxHeight = Math.max(minHeight, window.innerHeight - Math.max(0, top));
            height = Math.max(minHeight, Math.min(resizeState.height + deltaY, maxHeight));
        } else if (resizeState.edges.includes('n')) {
            const bottom = resizeState.top + resizeState.height;
            height = Math.max(minHeight, resizeState.height - deltaY);
            const maxHeight = Math.max(minHeight, Math.min(window.innerHeight, bottom));
            height = Math.min(height, maxHeight);
            top = bottom - height;
        }

        resizeState.appWindow.style.left = `${left}px`;
        resizeState.appWindow.style.top = `${top}px`;
        resizeState.appWindow.style.width = `${width}px`;
        resizeState.appWindow.style.height = `${height}px`;
        return;
    }
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    const bounds = dragState.appWindow.getBoundingClientRect();
    const minLeft = Math.min(0, 80 - bounds.width);
    const left = Math.max(minLeft, Math.min(event.clientX - dragState.offsetX, window.innerWidth - 80));
    const maxTop = Math.max(0, window.innerHeight - dragState.titlebarHeight);
    const top = Math.max(0, Math.min(event.clientY - dragState.offsetY, maxTop));
    dragState.appWindow.style.left = `${left}px`;
    dragState.appWindow.style.top = `${top}px`;
});

desktop.addEventListener('pointerup', (event) => {
    if (dragState && dragState.pointerId === event.pointerId) dragState = null;
    if (resizeState && resizeState.pointerId === event.pointerId) resizeState = null;
});

desktop.addEventListener('pointercancel', () => {
    dragState = null;
    resizeState = null;
});

document.querySelectorAll('[data-app]').forEach((button) => {
    button.addEventListener('click', () => openApp(button.dataset.app));
    if (button.classList.contains('desktop-icon')) {
        button.addEventListener('dblclick', () => openApp(button.dataset.app));
    }
});

document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => {
        document.getElementById(button.dataset.close).hidden = true;
    });
});

startButton.addEventListener('click', () => {
    if (desktop.classList.contains('is-virus-running') || desktop.classList.contains('is-virus-transitioning')) return;
    const opening = startMenu.hidden;
    startMenu.hidden = !startMenu.hidden;
    startButton.setAttribute('aria-expanded', String(!startMenu.hidden));
    if (opening) playSound('menuPopup');
});

document.addEventListener('click', (event) => {
    if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target)) closeStartMenu();
});

document.addEventListener('keydown', (event) => {
    if (desktop.classList.contains('is-virus-running') || desktop.classList.contains('is-virus-transitioning')) {
        if (event.shiftKey && event.key.toLowerCase() === 'x') {
            event.preventDefault();
            closeApp(desktop.querySelector('.app-window[data-app-window="virus"]'));
        } else if (event.key === 'Escape') {
            event.preventDefault();
        }
        return;
    }

    if (activeWindow && activeWindow.dataset.appWindow === 'pacman') {
        const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }[event.key];
        if (direction && !event.target.matches('input, textarea, select')) {
            event.preventDefault();
            moveSnake(direction);
        }
    }
    if (event.key === 'Escape') {
        closeStartMenu();
        closeApp(activeWindow);
    }
});

document.getElementById('shutDownButton').addEventListener('click', () => {
    playSound('exitWindows');
    closeStartMenu();
    stopVirusQuestionTimer();
    setVirusInteractionLock(false);
    desktop.querySelectorAll('.app-window').forEach((appWindow) => appWindow.remove());
    taskbarWindows.replaceChildren();
    activeWindow = null;
    appContent = null;
    desktop.hidden = true;
    powerScreen.hidden = false;
    powerScreen.classList.remove('is-starting');
    powerButton.disabled = false;
    isStarting = false;
    window.clearInterval(clockTimer);
    stopBinaryWallpaper();
    desktop.classList.remove('is-virus-corrupted', 'is-virus-critical');
});

function handleAppClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    switch (button.dataset.action) {
        case 'generation':
            generationIndex = Number(button.dataset.index);
            renderGeneration();
            break;
        case 'bus-mode':
            renderBusMode(button.dataset.mode);
            break;
        case 'flash':
            selectFlash(button.dataset.flash);
            break;
        case 'convert':
            convertNumber();
            break;
        case 'storage-calc':
            calculateStorage();
            break;
        case 'boolean':
            renderBoolean();
            break;
        case 'validate-hardware':
            validateHardware(true);
            break;
        case 'bandwidth':
            calculateBandwidth();
            break;
        case 'cpu-next':
            cpuStepIndex = Math.min(cpuStepIndex + 1, cpuSteps.length - 1);
            renderCpuStep();
            break;
        case 'cpu-reset':
            cpuStepIndex = 0;
            renderCpuStep();
            break;
        case 'memory-calc':
            calculateMemory();
            break;
        case 'address-calc':
            calculateAddresses();
            break;
        case 'diagnose':
            diagnoseCase();
            break;
        case 'backup-audit':
            auditBackup();
            break;
        case 'bitrot-check':
            appContent.querySelector('#bitrotResult').innerHTML = '<span class="build-status build-pass">✓ CHECKSUM DISTINTO DETECTADO</span><p>Un hash de verificación permite detectar que el archivo cambió; no repara el dato. Recupera una copia íntegra y conserva varias copias independientes.</p>';
            break;
        case 'syscall':
            renderSystemCall(button.dataset.call);
            break;
        case 'process-toggle':
            toggleProcessModel(button);
            break;
        case 'os-advice':
            updateOsRecommendation();
            break;
        case 'mines-new':
            createMinesGame();
            break;
        case 'mine-cell':
            revealMine(Number(button.dataset.index));
            break;
        case 'mine-flag':
            toggleMineFlagMode();
            break;
        case 'mine-context':
            toggleMineFlag(Number(button.dataset.index));
            break;
        case 'snake-move':
            moveSnake(button.dataset.direction);
            break;
        case 'snake-new':
            createSnakeGame();
            break;
        case 'virus-restart':
            startVirusSimulation();
            break;
        case 'virus-continue':
            beginVirusTrivia();
            break;
        case 'virus-answer':
            answerVirusQuestion(Number(button.dataset.answer));
            break;
    }
}

function handleAppChange(event) {
    if (event.target.matches('[data-hardware]')) validateHardware();
    if (event.target.matches('[data-os]')) updateOsRecommendation();
    if (event.target.matches('[data-boolean]')) renderBoolean();
}

function handleAppInput(event) {
    const target = event.target;
    if (target.matches('[data-generation-slider]')) {
        generationIndex = Number(target.value);
        renderGeneration();
    }
    if (target.matches('[data-number-slider]')) {
        appContent.querySelector('#numberBase').value = '10';
        appContent.querySelector('#numberInput').value = target.value;
        convertNumber();
    }
    if (target.matches('[data-storage-slider]')) {
        const paired = appContent.querySelector(target.dataset.storageSlider === 'size' ? '#fileMegabytes' : '#networkMbps');
        paired.value = target.value;
        calculateStorage();
    }
    if (target.matches('[data-bandwidth-slider]')) {
        appContent.querySelector(target.dataset.bandwidthSlider === 'frequency' ? '#busFrequency' : '#busWidth').value = target.value;
        calculateBandwidth();
    }
    if (target.matches('[data-memory-slider]')) {
        appContent.querySelector('#ramRate').value = target.value;
        calculateMemory();
    }
    if (target.matches('[data-retention-slider]')) {
        appContent.querySelector('#retentionMonths').value = target.value;
        renderRetention(appContent);
    }
    if (target.matches('[data-quantum-slider]')) {
        const value = Number(target.value);
        appContent.querySelector('#quantumValue').textContent = `${value} ms`;
        appContent.querySelector('#quantumGraph').style.setProperty('--chart-value', `${value / 20 * 100}%`);
        const model = appContent.querySelector('#processModel');
        if (model.classList.contains('is-running')) {
            appContent.querySelector('#processResult').innerHTML = `<strong>Quantum ${value} ms: Editor recibe CPU.</strong><p>Al terminar su turno, el planificador puede ceder CPU a otro proceso. El quantum cambia el tiempo asignado, no los permisos ni la memoria virtual.</p>`;
        }
    }
}

function renderApp(appId) {
    const pages = {
        evolution: renderEvolutionApp,
        numbers: renderNumbersApp,
        hardware: renderHardwareApp,
        cpu: renderCpuApp,
        storage: renderStorageApp,
        systems: renderSystemsApp,
        mines: renderMinesApp,
        pacman: renderPacmanApp,
        virus: renderVirusApp
    };
    return pages[appId]();
}

function renderMinesApp() {
    return `${appIntro('ARCADE CLÁSICO', 'Buscaminas', 'Descubre las casillas seguras y evita las minas. Los números cuentan las minas vecinas.') }
        <section class="lab-panel game-panel"><div class="game-toolbar"><span id="minesStatus" aria-live="polite"></span><button class="retro-button" type="button" data-action="mines-new">Nueva partida</button></div><button class="retro-button" type="button" data-action="mine-flag" aria-pressed="false" id="mineFlagButton">🚩 Modo bandera: apagado</button><p class="muted">Clic derecho para poner/quitar bandera, o activa el modo bandera para tocar en móvil.</p><div class="mines-grid" id="minesGrid" aria-label="Tablero de buscaminas"></div></section>`;
}

function currentGameId() {
    return appContent.closest('.app-window').dataset.appWindow;
}

function initMinesGame() {
    createMinesGame();
}

function createMinesGame() {
    const state = { mines: new Set(), revealed: new Set(), flags: new Set(), over: false, firstMove: true, flagMode: false, size: 9, total: 10 };
    while (state.mines.size < state.total) state.mines.add(Math.floor(Math.random() * state.size * state.size));
    mineGames.set(currentGameId(), state);
    renderMinesBoard();
}

function renderMinesBoard() {
    const state = mineGames.get(currentGameId());
    const grid = appContent.querySelector('#minesGrid');
    if (!grid) return;
    grid.innerHTML = Array.from({ length: state.size * state.size }, (_, index) => {
        const shown = state.revealed.has(index);
        const mine = state.mines.has(index);
        const flagged = state.flags.has(index);
        let neighbors = 0;
        const row = Math.floor(index / state.size), col = index % state.size;
        for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
            const r = row + y, c = col + x;
            if (r >= 0 && r < state.size && c >= 0 && c < state.size && state.mines.has(r * state.size + c)) neighbors++;
        }
        const content = shown ? (mine ? '💣' : (neighbors || '')) : (flagged ? '🚩' : '');
        return `<button type="button" class="mine-cell${shown ? ' is-revealed' : ''}${mine && state.over ? ' is-mine' : ''}${flagged ? ' is-flagged' : ''}" data-action="mine-cell" data-index="${index}" aria-label="${shown ? (mine ? 'Mina' : `Casilla revelada ${neighbors ? `, ${neighbors} minas vecinas` : 'vacía'}`) : (flagged ? 'Bandera, casilla oculta' : 'Casilla oculta')}" ${state.over || shown ? 'disabled' : ''}>${content}</button>`;
    }).join('');
    const safeRevealed = state.revealed.size - [...state.revealed].filter((i) => state.mines.has(i)).length;
    const status = state.over ? (state.won ? '¡Ganaste! Tablero despejado.' : '¡Boom! Encontraste una mina.') : `Minas: ${state.total - state.flags.size} · Casillas seguras: ${safeRevealed} / ${state.size * state.size - state.total}`;
    appContent.querySelector('#minesStatus').textContent = status;
    const flagButton = appContent.querySelector('#mineFlagButton');
    flagButton.setAttribute('aria-pressed', String(state.flagMode));
    flagButton.textContent = `🚩 Modo bandera: ${state.flagMode ? 'encendido' : 'apagado'}`;
}

function revealMine(index) {
    const state = mineGames.get(currentGameId());
    if (!state || state.over || state.flags.has(index)) return;
    if (state.flagMode) {
        toggleMineFlag(index);
        return;
    }
    if (state.firstMove && state.mines.has(index)) {
        state.mines.delete(index);
        let replacement;
        do { replacement = Math.floor(Math.random() * state.size * state.size); }
        while (replacement === index || state.mines.has(replacement));
        state.mines.add(replacement);
    }
    state.firstMove = false;
    state.revealed.add(index);
    if (state.mines.has(index)) {
        state.over = true;
        state.mines.forEach((mine) => state.revealed.add(mine));
    } else {
        revealEmptyNeighbors(state, index);
    }
    if (!state.over && state.revealed.size === state.size * state.size - state.total) {
        state.over = true;
        state.won = true;
    }
    renderMinesBoard();
}

function revealEmptyNeighbors(state, start) {
    const pending = [start];
    while (pending.length) {
        const index = pending.pop();
        const row = Math.floor(index / state.size), col = index % state.size;
        let neighbors = 0;
        for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
            const r = row + y, c = col + x;
            if (r >= 0 && r < state.size && c >= 0 && c < state.size && state.mines.has(r * state.size + c)) neighbors++;
        }
        if (neighbors) continue;
        for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
            const r = row + y, c = col + x, neighbor = r * state.size + c;
            if (r < 0 || r >= state.size || c < 0 || c >= state.size || state.mines.has(neighbor) || state.revealed.has(neighbor) || state.flags.has(neighbor)) continue;
            state.revealed.add(neighbor);
            pending.push(neighbor);
        }
    }
}

function toggleMineFlagMode() {
    const state = mineGames.get(currentGameId());
    if (!state || state.over) return;
    state.flagMode = !state.flagMode;
    renderMinesBoard();
}

function toggleMineFlag(index) {
    const state = mineGames.get(currentGameId());
    if (!state || state.over || state.revealed.has(index)) return;
    if (state.flags.has(index)) state.flags.delete(index);
    else if (state.flags.size < state.total) state.flags.add(index);
    renderMinesBoard();
}

const snakeDirections = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
function renderPacmanApp() {
    return `${appIntro('ARCADE CLÁSICO', 'Snake', 'Usa las flechas o WASD para moverte. Come las manzanas, atraviesa los laterales y evita chocar contigo o con los bordes superior e inferior.') }
        <section class="lab-panel game-panel"><div class="game-toolbar"><span id="snakeStatus" aria-live="polite">Pulsa una dirección para empezar</span><button class="retro-button" type="button" data-action="snake-new">Reiniciar</button></div><div id="snakeBoard" class="snake-board" aria-label="Tablero Snake"></div><div class="snake-controls"><button type="button" data-action="snake-move" data-direction="up" aria-label="Arriba">↑</button><button type="button" data-action="snake-move" data-direction="left" aria-label="Izquierda">←</button><button type="button" data-action="snake-move" data-direction="down" aria-label="Abajo">↓</button><button type="button" data-action="snake-move" data-direction="right" aria-label="Derecha">→</button></div></section>`;
}
function initPacmanGame() { createSnakeGame(); }
function createSnakeGame() {
    stopSnakeGame(currentGameId());
    pacmanGames.set(currentGameId(), { size: 12, snake: [65, 64, 63], direction: 'right', nextDirection: 'right', food: 70, score: 0, over: false, timer: null });
    renderSnakeBoard();
}
function renderSnakeBoard() {
    const state = pacmanGames.get(currentGameId()), board = appContent.querySelector('#snakeBoard');
    if (!board) return;
    board.innerHTML = Array.from({ length: state.size * state.size }, (_, index) => {
        const snakeIndex = state.snake.indexOf(index);
        return `<span class="snake-cell${snakeIndex === 0 ? ' snake-head' : snakeIndex > 0 ? ' snake-body' : ''}${index === state.food ? ' snake-food' : ''}">${snakeIndex === 0 ? '●' : snakeIndex > 0 ? '' : index === state.food ? '🍎' : ''}</span>`;
    }).join('');
    appContent.querySelector('#snakeStatus').textContent = state.over ? `¡Fin del juego! Puntuación: ${state.score}` : `Puntuación: ${state.score}${state.timer ? '' : ' · Pulsa una dirección para empezar'}`;
}
function moveSnake(direction) {
    const state = pacmanGames.get(currentGameId());
    if (!state || state.over || !snakeDirections[direction]) return;
    const reverse = { up: 'down', down: 'up', left: 'right', right: 'left' };
    if (state.snake.length > 1 && reverse[state.direction] === direction) return;
    state.nextDirection = direction;
    if (!state.timer) {
        state.timer = window.setInterval(() => tickSnake(currentGameId()), 180);
        renderSnakeBoard();
    }
}
function tickSnake(gameId) {
    const state = pacmanGames.get(gameId);
    if (!state || state.over) return;
    state.direction = state.nextDirection;
    const [dy, dx] = snakeDirections[state.direction], head = state.snake[0];
    const row = Math.floor(head / state.size) + dy;
    const col = (head % state.size + dx + state.size) % state.size;
    const next = row * state.size + col;
    const eating = next === state.food;
    const collisionBody = eating ? state.snake : state.snake.slice(0, -1);
    if (row < 0 || row >= state.size || collisionBody.includes(next)) {
        state.over = true;
        stopSnakeGame(gameId);
    } else {
        state.snake.unshift(next);
        if (eating) {
            state.score++;
            const free = Array.from({ length: state.size * state.size }, (_, index) => index).filter((index) => !state.snake.includes(index));
            if (!free.length) state.over = true;
            else state.food = free[Math.floor(Math.random() * free.length)];
        } else state.snake.pop();
    }
    const windowElement = desktop.querySelector(`.app-window[data-app-window="${gameId}"]`);
    if (windowElement && !windowElement.hidden && activeWindow === windowElement) {
        appContent = windowElement.querySelector('.app-content');
        renderSnakeBoard();
    }
}
function stopSnakeGame(gameId) {
    const state = pacmanGames.get(gameId);
    if (state && state.timer) {
        window.clearInterval(state.timer);
        state.timer = null;
    }
}
function renderVirusApp() {
    return `<section class="virus-screen" id="virusExperience" hidden><div class="virus-heading"><span>☣️</span><div><span class="eyebrow">CIH · CHERNOBYL.EXE</span><h2>Trivia de supervivencia</h2></div></div><section class="virus-intro" id="virusIntro"><span class="eyebrow">14 PREGUNTAS · ¡A TODA VELOCIDAD!</span><h3>¡Tu PC está en juego!</h3><p>Si fallas, pierdes el PC… ¡el virtual, tranqui!</p><button class="retro-button" type="button" data-action="virus-continue">Presiona para continuar</button></section><div id="virusTrivia" hidden><div class="virus-question-meta"><span id="virusQuestionNumber">PREGUNTA 1 / 14</span><div class="virus-timebar" id="virusTimebar" role="progressbar" aria-label="Tiempo para responder" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100"><span id="virusTimebarFill"></span></div></div><div id="virusChallenge"></div><p id="virusAudioStatus" class="virus-audio-status" role="status" hidden></p><small class="virus-shortcut">SHIFT + X · SALIR DEL RETO</small></div></section>`;
}
function startVirusSimulation() {
    stopVirusQuestionTimer();
    startVirusMusic();
    const openingQuestions = [1, 5, 6, 2];
    const remainingQuestions = virusQuestions.map((_, index) => index).filter((index) => !openingQuestions.includes(index));
    for (let index = remainingQuestions.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [remainingQuestions[index], remainingQuestions[swapIndex]] = [remainingQuestions[swapIndex], remainingQuestions[index]];
    }
    const questionOrder = [...openingQuestions, ...remainingQuestions];
    virusState = {
        integrity: 100,
        correct: 0,
        question: null,
        answered: false,
        showingResult: false,
        questionNumber: 0,
        questionOrder
    };
    renderVirusDamage();
    closeStartMenu();
    if (desktop.classList.contains('is-virus-running')) {
        desktop.classList.remove('is-virus-corrupted', 'is-virus-critical');
        showVirusIntro();
        return;
    }

    desktop.classList.add('is-virus-transitioning');
    setVirusInteractionLock(true, desktop.querySelector('.app-window[data-app-window="virus"]'));
    startVirusTransition();
}

function finishVirusTransition() {
    virusTransition.hidden = true;
    desktop.classList.remove('is-virus-entering', 'is-virus-transitioning');
    const virusWindow = desktop.querySelector('.app-window[data-app-window="virus"]');
    appContent = virusWindow.querySelector('.app-content');
    appContent.querySelector('#virusExperience').hidden = false;
    startBinaryWallpaper();
    setVirusInteractionLock(true, virusWindow);
    showVirusIntro();
}

function showVirusIntro() {
    appContent.querySelector('#virusIntro').hidden = false;
    appContent.querySelector('#virusTrivia').hidden = true;
}

function beginVirusTrivia() {
    if (!virusState) return;
    appContent.querySelector('#virusIntro').hidden = true;
    appContent.querySelector('#virusTrivia').hidden = false;
    nextVirusQuestion();
}

function startVirusMusic() {
    if (!virusMusic.paused) return;
    const audioStatus = desktop.querySelector('#virusAudioStatus');
    if (audioStatus) {
        audioStatus.textContent = '';
        audioStatus.hidden = true;
    }
    virusMusic.currentTime = 0;
    virusMusic.play().catch((error) => {
        if (error.name === 'AbortError') return;
        console.warn('No se pudo reproducir assets/ago2.mp3.', error);
        const status = desktop.querySelector('#virusAudioStatus');
        if (status) {
            status.textContent = 'La música no cargó. Revisa assets/ago2.mp3.';
            status.hidden = false;
        }
    });
}

function stopVirusMusic() {
    virusMusic.pause();
    virusMusic.currentTime = 0;
}

function startVirusTransition() {
    stopVirusTransition();
    desktop.classList.add('is-virus-entering');
    virusTransition.hidden = false;
    virusTransitionLog.replaceChildren();
    const output = [
        ['CIH // RETROOS CONSOLE v2.4', 'system'],
        ['> attach virtual terminal ................. OK', 'ok'],
        ['> inspect demo memory map ................. OK', 'ok'],
        ['[MEM] 640 KB conventional / 384 KB extended', 'info'],
        ['> check instruction bus .................. READY', 'ok'],
        ['> check data bus ......................... READY', 'ok'],
        ['> check control signals .................. READY', 'ok'],
        ['[CPU] fetch/decode pipeline ............... ONLINE', 'info'],
        ['> verify virtual boot record ............. OK', 'ok'],
        ['> enumerate desktop icon table ........... 09 entries', 'info'],
        ['> inspect icon 01: evolution ............. FOUND', 'ok'],
        ['> inspect icon 02: numbers ............... FOUND', 'ok'],
        ['> inspect icon 03: hardware .............. FOUND', 'ok'],
        ['> inspect icon 04: processor ............. FOUND', 'ok'],
        ['[WARN] unexpected desktop state detected', 'warn'],
        ['> reroute visual output .................. DONE', 'ok'],
        ['> switch palette ........................ GREEN/BLACK', 'info'],
        ['> initialize binary display .............. ACTIVE', 'ok'],
        ['> preserve host files .................... NOT TOUCHED', 'ok'],
        ['> launch trivia interface ................ READY', 'ok'],
        ['CIH // virtual session initialized', 'system']
    ];
    output.forEach(([message, type], index) => {
        virusTransitionTimers.push(window.setTimeout(() => {
            if (!desktop.classList.contains('is-virus-entering')) return;
            const line = document.createElement('div');
            line.className = `virus-terminal-line is-${type}`;
            line.textContent = message;
            virusTransitionLog.appendChild(line);
            virusTransitionLog.scrollTop = virusTransitionLog.scrollHeight;
        }, index * 190));
    });
    virusTransitionTimers.push(window.setTimeout(() => {
        virusTransitionTimers = [];
        finishVirusTransition();
    }, 5000));
}

function stopVirusTransition() {
    virusTransitionTimers.forEach((timer) => window.clearTimeout(timer));
    virusTransitionTimers = [];
    desktop.classList.remove('is-virus-entering');
    virusTransition.hidden = true;
}

function setVirusInteractionLock(locked, virusWindow = null) {
    if (locked) {
        [...desktop.children].forEach((element) => {
            if (element === binaryWallpaper || element === virusTransition || element === virusWindow) return;
            if (!virusInertStates.has(element)) virusInertStates.set(element, element.inert);
            element.inert = true;
        });
        virusWindow?.focus({ preventScroll: true });
        return;
    }

    virusInertStates.forEach((wasInert, element) => {
        if (element.isConnected) element.inert = wasInert;
    });
    virusInertStates.clear();
}

function nextVirusQuestion() {
    if (!virusState || virusState.integrity <= 0) return;
    stopVirusQuestionTimer();
    virusState.question = virusQuestions[virusState.questionOrder[virusState.questionNumber % virusState.questionOrder.length]];
    virusState.questionNumber++;
    virusState.questionDuration = Math.max(6, 20 - (14 * (virusState.questionNumber - 1)) / 13);
    virusState.questionDeadline = Date.now() + virusState.questionDuration * 1000;
    virusState.answered = false;
    virusState.showingResult = false;
    renderVirusChallenge('¡Dale! El PC virtual cuenta contigo.');
    updateVirusTimebar(1, false);
    virusQuestionTimer = window.setInterval(updateVirusQuestionTimer, 100);
    updateVirusQuestionTimer();
}

function updateVirusQuestionTimer() {
    if (!virusState) return;
    if (virusState.showingResult) {
        const remaining = Math.max(0, virusState.resultDeadline - Date.now());
        updateVirusTimebar(remaining / 3000, true);
        if (remaining > 0) return;

        stopVirusQuestionTimer();
        virusState.showingResult = false;
        if (virusState.integrity <= 0) {
            renderVirusChallenge('¡PC virtual congelado!');
            return;
        }
        nextVirusQuestion();
        return;
    }

    if (virusState.answered) return;
    const remaining = Math.max(0, virusState.questionDeadline - Date.now());
    updateVirusTimebar(remaining / (virusState.questionDuration * 1000), false);
    if (remaining > 0) return;

    showVirusResult('¡Tiempo! El PC virtual aguanta. ¡Sigue!');
}

function stopVirusQuestionTimer() {
    window.clearInterval(virusQuestionTimer);
    virusQuestionTimer = null;
}

function answerVirusQuestion(answerIndex) {
    if (!virusState || virusState.answered || virusState.integrity <= 0) return;
    if (Date.now() >= virusState.questionDeadline) {
        updateVirusQuestionTimer();
        return;
    }
    const correct = answerIndex === virusState.question.correct;
    const answerFeedback = correct
        ? `¡Bien! ${virusState.question.explanation}`
        : `¡Uy, era ${virusState.question.answers[virusState.question.correct]}! ${virusState.question.explanation}`;
    if (correct) {
        virusState.correct++;
        virusState.integrity = Math.min(100, virusState.integrity + 8);
        renderVirusDamage();
    } else {
        virusState.integrity = Math.max(0, virusState.integrity - 25);
        desktop.classList.add('is-virus-corrupted');
        desktop.classList.toggle('is-virus-critical', virusState.integrity === 0);
        renderVirusDamage();
    }

    showVirusResult(answerFeedback);
}

function showVirusResult(feedback) {
    stopVirusQuestionTimer();
    virusState.answered = true;
    virusState.showingResult = true;
    virusState.resultDeadline = Date.now() + 3000;
    renderVirusChallenge(feedback);
    updateVirusTimebar(1, true);
    virusQuestionTimer = window.setInterval(updateVirusQuestionTimer, 100);
    updateVirusQuestionTimer();
}

function updateVirusTimebar(progress, isResult) {
    const timebar = appContent.querySelector('#virusTimebar');
    const fill = appContent.querySelector('#virusTimebarFill');
    const percentage = Math.max(0, Math.min(1, progress)) * 100;
    fill.style.width = `${percentage}%`;
    timebar.setAttribute('aria-valuenow', String(Math.round(percentage)));
    timebar.setAttribute('aria-label', isResult ? 'Tiempo para leer el resultado' : 'Tiempo para responder');
    timebar.classList.toggle('is-urgent', percentage <= 25);
}

function renderVirusDamage() {
    const icons = [...desktop.querySelectorAll('.desktop-icons .desktop-icon')];
    const damagedCount = Math.ceil((100 - virusState.integrity) / 100 * icons.length);
    icons.forEach((icon, index) => icon.classList.toggle('is-virus-damaged', index < damagedCount));
}

function renderVirusChallenge(feedback) {
    const challenge = appContent.querySelector('#virusChallenge');
    appContent.querySelector('#virusQuestionNumber').textContent = `PREGUNTA ${Math.min(virusState.questionNumber, 14)} / 14`;

    if (virusState.showingResult) {
        challenge.innerHTML = `<p class="virus-feedback" aria-live="polite">${feedback}</p>`;
        return;
    }

    if (virusState.integrity === 0) {
        challenge.innerHTML = `<p class="virus-feedback">${feedback}</p><button class="retro-button" type="button" data-action="virus-restart">Reparar y reintentar</button>`;
        return;
    }

    const question = virusState.question;
    challenge.innerHTML = `<section class="virus-question"><span class="eyebrow">${question.pillar}</span><h3>${question.question}</h3><div class="virus-answers">${question.answers.map((answer, index) => `<button class="retro-button" type="button" data-action="virus-answer" data-answer="${index}">${answer}</button>`).join('')}</div></section><p class="virus-feedback" aria-live="polite">${feedback}</p>`;
}

function appIntro(kicker, title, description) {
    return `<div class="app-intro"><span class="eyebrow">${kicker}</span><h2>${title}</h2><p>${description}</p></div>`;
}

function renderEvolutionApp() {
    return `${appIntro('PILAR 01 · UNIDAD 1', 'Una máquina del tiempo para tus bits', 'Viaja por las generaciones y luego pon dos arquitecturas a competir.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">EXPLORADOR DE GENERACIONES</span><h3 id="generationTitle"></h3></div><span class="pixel-stamp" id="generationEmoji"></span></div>
            <div class="timeline" id="generationButtons">${generations.map((item, index) => `<button type="button" class="timeline-stop" data-action="generation" data-index="${index}"><span>${index === 4 ? 'HOY' : `0${index + 1}`}</span><small>${item.year}</small></button>`).join('')}</div>
            <label class="slider-control">Recorrer generaciones <output id="generationValue">1 / 5</output><input type="range" min="0" max="4" step="1" value="0" data-generation-slider aria-label="Seleccionar generación"></label>
            <div class="retro-chart" id="generationGraph" aria-label="Progreso por las cinco generaciones"><span class="chart-caption">Recorrido histórico · 5 generaciones</span><div class="chart-track"><i></i></div></div>
            <div class="generation-card" id="generationCard"></div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">ARQUITECTURAS EN DUELO</span><h3>Von Neumann vs. Harvard</h3></div><span class="pixel-stamp">BUS!</span></div>
            <p class="muted">Presiona “Siguiente ciclo” y observa cómo viajan instrucción y dato.</p>
            <div class="segmented-control"><button type="button" class="is-selected" data-action="bus-mode" data-mode="von">Von Neumann · un bus</button><button type="button" data-action="bus-mode" data-mode="harvard">Harvard · buses separados</button></div>
            <div class="bus-stage" id="busStage"></div>
        </section>`;
}

function renderGeneration() {
    const item = generations[generationIndex];
    appContent.querySelectorAll('.timeline-stop').forEach((button, index) => button.classList.toggle('is-selected', index === generationIndex));
    appContent.querySelector('[data-generation-slider]').value = generationIndex;
    appContent.querySelector('#generationValue').textContent = `${generationIndex + 1} / ${generations.length}`;
    appContent.querySelector('#generationGraph').style.setProperty('--chart-value', `${(generationIndex + 1) / generations.length * 100}%`);
    appContent.querySelector('#generationTitle').textContent = `${item.name} · ${item.year}`;
    appContent.querySelector('#generationEmoji').textContent = item.emoji;
    appContent.querySelector('#generationCard').innerHTML = `<div class="generation-facts"><article><span>TECNOLOGÍA BASE</span><strong>${item.tech}</strong></article><article><span>MEMORIA</span><strong>${item.memory}</strong></article><article><span>SOFTWARE</span><strong>${item.software}</strong></article></div>`;
    renderBusMode('von');
}

function renderBusMode(mode) {
    const isHarvard = mode === 'harvard';
    const stage = appContent.querySelector('#busStage');
    if (!stage) return;
    appContent.querySelectorAll('[data-action="bus-mode"]').forEach((button) => button.classList.toggle('is-selected', button.dataset.mode === mode));
    stage.innerHTML = `<div class="architecture-diagram ${isHarvard ? 'harvard' : 'von'}">
        <div class="arch-memory"><span>📦</span><strong>${isHarvard ? 'Memoria de instrucciones' : 'Memoria compartida'}</strong></div>
        <div class="arch-bus"><span class="bus-lane instruction-lane">INSTRUCCIÓN</span>${isHarvard ? '<span class="bus-lane data-lane">DATO</span>' : ''}<span class="bus-dot">●</span></div>
        <div class="arch-cpu"><span>🧠</span><strong>CPU</strong><small>UC + ALU</small></div>
        <div class="arch-memory data-memory"><span>🗃️</span><strong>${isHarvard ? 'Memoria de datos' : 'Misma memoria'}</strong></div>
        <p class="architecture-note">${isHarvard ? 'Dos rutas permiten buscar una instrucción y leer un dato a la vez. Más paralelismo; diseño más complejo.' : 'Instrucciones y datos comparten ruta: si ambos necesitan el bus, esperan su turno. Ese límite se conoce como cuello de botella de Von Neumann.'}</p>
        <button type="button" class="retro-button" data-action="bus-mode" data-mode="${isHarvard ? 'von' : 'harvard'}">Cambiar arquitectura</button>
    </div>`;
}

function renderNumbersApp() {
    return `${appIntro('PILAR 02 · UNIDAD 1.4', 'Los números también tienen acento', 'La misma cantidad puede hablar en base 2, 8, 10 o 16. Prueba, convierte y mira el procedimiento.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">CONVERSOR EXPLICATIVO</span><h3>Traductor de numerales</h3></div><span class="pixel-stamp">0b·0x</span></div>
            <div class="control-grid">
                <label>Numeral de entrada<input id="numberInput" type="text" inputmode="text" value="173" autocomplete="off"></label>
                <label>Está escrito en<select id="numberBase"><option value="10">Decimal · base 10</option><option value="2">Binario · base 2</option><option value="8">Octal · base 8</option><option value="16">Hexadecimal · base 16</option></select></label>
                <label>Convertir a<select id="targetBase"><option value="2">Binario · base 2</option><option value="8">Octal · base 8</option><option value="10">Decimal · base 10</option><option value="16">Hexadecimal · base 16</option></select></label>
            </div>
            <label class="slider-control">Valor para representar en 8 bits <output id="numberSliderValue">173</output><input type="range" min="0" max="255" step="1" value="173" data-number-slider></label>
            <div class="retro-chart" id="numberGraph" aria-label="Magnitud del valor seleccionado"><span class="chart-caption">Valor respecto al máximo de 8 bits</span><div class="chart-track"><i></i></div></div>
            <button type="button" class="retro-button" data-action="convert">¡Convertir y explicar!</button><div class="result-box" id="conversionResult" aria-live="polite"></div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">DATOS EN REPOSO ≠ DATOS EN VUELO</span><h3>¿Cuánto pesa y cuánto tarda?</h3></div><span class="pixel-stamp">÷8</span></div>
            <div class="control-grid">
                <label>Tamaño del archivo (MB)<input id="fileMegabytes" type="number" min="0" step="any" value="750"></label>
                <label>Velocidad de descarga (Mbps)<input id="networkMbps" type="number" min="0.01" step="any" value="100"></label>
            </div>
            <label class="slider-control">Tamaño para comparar (MB) <output id="fileSizeValue">750 MB</output><input type="range" min="10" max="2000" step="10" value="750" data-storage-slider="size"></label>
            <div class="retro-chart" id="fileSizeGraph" aria-label="Tamaño de archivo seleccionado"><span class="chart-caption">Tamaño del archivo · escala 0–2000 MB</span><div class="chart-track"><i></i></div></div>
            <button type="button" class="retro-button" data-action="storage-calc">Calcular viaje</button><div class="result-box" id="storageResult" aria-live="polite"></div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">LABORATORIO BOOLEANO · PÍXELES SATELITALES</span><h3>¿Es agua o no?</h3></div><span class="pixel-stamp">0 / 1</span></div>
            <p class="muted">El píxel se marca como agua si su señal infrarroja indica agua Y su ubicación está en la zona de estudio.</p>
            <div class="control-grid boolean-inputs">
                <label><input id="boolA" type="checkbox" checked data-boolean> A · Señal infrarroja indica agua</label>
                <label><input id="boolB" type="checkbox" checked data-boolean> B · Está dentro de la zona</label>
                <label>Compuerta<select id="gateType" data-boolean><option value="AND">AND · ambas condiciones</option><option value="OR">OR · al menos una</option><option value="NOT">NOT · negar A</option></select></label>
            </div>
            <div class="result-box boolean-result" id="booleanResult" aria-live="polite"></div>
        </section>`;
}

function convertNumber() {
    const input = appContent.querySelector('#numberInput');
    const from = Number(appContent.querySelector('#numberBase').value);
    const to = Number(appContent.querySelector('#targetBase').value);
    const output = appContent.querySelector('#conversionResult');
    const raw = input.value.trim();
    const value = Number.parseInt(raw, from);
    const numberSlider = appContent.querySelector('[data-number-slider]');
    if (numberSlider && from === 10 && Number.isInteger(value) && value >= 0 && value <= 255) {
        numberSlider.value = value;
        appContent.querySelector('#numberSliderValue').textContent = value;
        appContent.querySelector('#numberGraph').style.setProperty('--chart-value', `${value / 255 * 100}%`);
    }
    if (!raw || !Number.isSafeInteger(value) || value < 0 || value.toString(from) !== raw.toLowerCase()) {
        playSound('programError');
        output.innerHTML = '<strong>Ese numeral no corresponde a la base elegida.</strong><p>Usa dígitos válidos y un entero no negativo. Por ejemplo, en base 2 solo se permiten 0 y 1.</p>';
        return;
    }
    const expanded = raw.toUpperCase().split('').reverse().map((digit, index) => `${digit} × ${from}<sup>${index}</sup>`).reverse().join(' + ');
    const binary = value.toString(2).padStart(Math.ceil(value.toString(2).length / 4) * 4, '0');
    output.innerHTML = `<span class="result-label">RESULTADO · BASE ${to}</span><strong class="big-result">${value.toString(to).toUpperCase()}<small><sub>${to}</sub></small></strong><p><b>Método posicional:</b> ${expanded} = ${value} en decimal.</p><p><b>En binario:</b> ${binary} · agrupado desde la derecha en bloques de 4 (pesos 8–4–2–1) para leer hexadecimal.</p>`;
}

function calculateStorage() {
    const size = Number(appContent.querySelector('#fileMegabytes').value);
    const speed = Number(appContent.querySelector('#networkMbps').value);
    const output = appContent.querySelector('#storageResult');
    const sizeSlider = appContent.querySelector('[data-storage-slider="size"]');
    if (sizeSlider && size >= 10 && size <= 2000) {
        sizeSlider.value = Math.round(size / 10) * 10;
        appContent.querySelector('#fileSizeValue').textContent = `${sizeSlider.value} MB`;
        appContent.querySelector('#fileSizeGraph').style.setProperty('--chart-value', `${size / 2000 * 100}%`);
    }
    if (!Number.isFinite(size) || size <= 0 || !Number.isFinite(speed) || speed <= 0) {
        playSound('exclamation');
        output.innerHTML = '<strong>Introduce un tamaño y una velocidad mayores que cero.</strong>';
        return;
    }
    const bytes = size * 1_000_000;
    const seconds = size * 8 / speed;
    output.innerHTML = `<div class="result-columns"><article><span>EN DISCO · BASE 1024</span><strong>${(bytes / 1024 / 1024).toFixed(2)} MiB</strong><small>${bytes.toLocaleString('es')} bytes ÷ 1,048,576</small></article><article><span>POR LA RED · BASE 1000</span><strong>${(size * 8).toFixed(0)} Mbit</strong><small>${size} MB × 1,000,000 bytes × 8 bits</small></article><article><span>TIEMPO IDEAL</span><strong>${formatDuration(seconds)}</strong><small>${(size * 8).toFixed(0)} Mbit ÷ ${speed} Mbit/s</small></article></div><p class="muted">Estimación teórica: la sobrecarga de protocolos y la variación de red pueden aumentar el tiempo real.</p>`;
}

function formatDuration(seconds) {
    if (seconds < 60) return `${seconds.toFixed(1)} s`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ${Math.round(seconds % 60)} s`;
}

function renderBoolean() {
    const a = appContent.querySelector('#boolA').checked;
    const b = appContent.querySelector('#boolB').checked;
    const gate = appContent.querySelector('#gateType').value;
    const result = gate === 'AND' ? a && b : gate === 'OR' ? a || b : !a;
    const explanation = gate === 'AND' ? `${Number(a)} AND ${Number(b)} = ${Number(result)} · las dos condiciones deben ser verdaderas.` : gate === 'OR' ? `${Number(a)} OR ${Number(b)} = ${Number(result)} · basta con que una condición sea verdadera.` : `NOT ${Number(a)} = ${Number(result)} · NOT invierte la señal A.`;
    appContent.querySelector('#booleanResult').innerHTML = `<span class="logic-lamp ${result ? 'lamp-on' : ''}">${result ? 'AGUA' : 'NO AGUA'}</span><p>${explanation}</p><small>Tabla rápida · AND: 1,1→1 · OR: 0,1→1 · NOT: 0→1</small>`;
}

function renderHardwareApp() {
    return `${appIntro('PILAR 03 · UNIDAD 2', 'Arma una PC sin piezas peleadas', 'Elige un perfil y ensambla. El validador explica compatibilidad y cuellos de botella; no solo reparte semáforos.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">TECHQUEST · TALLER DE ENSAMBLAJE</span><h3>Configura tu máquina</h3></div><span class="pixel-stamp">BUILD</span></div>
            <div class="control-grid three-col">
                <label>Perfil<select data-hardware id="pcProfile"><option value="office">Oficina</option><option value="gaming">Gaming</option><option value="render">Servidor / render</option></select></label>
                <label>Gabinete<select data-hardware id="caseSize"><option value="ATX">ATX</option><option value="Micro-ATX">Micro-ATX</option><option value="Mini-ITX">Mini-ITX</option></select></label>
                <label>Placa madre<select data-hardware id="boardSize"><option value="ATX">ATX</option><option value="Micro-ATX">Micro-ATX</option><option value="Mini-ITX">Mini-ITX</option></select></label>
                <label>RAM admitida por la placa<select data-hardware id="boardRam"><option value="DDR4">DDR4</option><option value="DDR5">DDR5</option></select></label>
                <label>RAM<select data-hardware id="ramType"><option value="DDR4">DDR4</option><option value="DDR5">DDR5</option></select></label>
                <label>Capacidad<select data-hardware id="ramCapacity"><option value="8">8 GB</option><option value="16">16 GB</option><option value="32">32 GB</option><option value="64">64 GB</option></select></label>
                <label>Canales<select data-hardware id="ramChannel"><option value="single">Single channel</option><option value="dual">Dual channel</option></select></label>
                <label>Almacenamiento<select data-hardware id="driveType"><option value="hdd">HDD magnético</option><option value="sata">SSD SATA</option><option value="nvme-m">M.2 NVMe · llave M</option><option value="sata-bm">M.2 SATA · llave B+M</option></select></label>
                <label>Ranura M.2 de placa<select data-hardware id="m2Slot"><option value="M">M · NVMe</option><option value="B+M">B+M · SATA o NVMe según placa</option><option value="none">Sin ranura M.2</option></select></label>
            </div>
            <button type="button" class="retro-button" data-action="validate-hardware">Revisar compatibilidad</button>
            <div class="result-box" id="hardwareResult" aria-live="polite"></div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">SIMULADOR DE BUSES</span><h3>¿Cuántos datos caben por segundo?</h3></div><span class="pixel-stamp">GB/s</span></div>
            <div class="control-grid">
                <label>Frecuencia del bus (MHz)<input type="number" id="busFrequency" min="1" value="800"></label>
                <label>Ancho del bus (bits)<input type="number" id="busWidth" min="1" value="64"></label>
            </div>
            <label class="slider-control">Frecuencia interactiva (MHz) <output id="busFrequencyValue">800 MHz</output><input type="range" min="100" max="2000" step="100" value="800" data-bandwidth-slider="frequency"></label>
            <div class="retro-chart" id="bandwidthGraph" aria-label="Gráfico de ancho de banda"><span class="chart-caption">Ancho de banda teórico</span><div class="chart-track"><i></i></div></div>
            <button type="button" class="retro-button" data-action="bandwidth">Calcular ancho de banda</button><div class="result-box" id="bandwidthResult" aria-live="polite"></div>
            <div class="bus-controls"><button type="button" class="retro-button" data-action="bus-mode" data-mode="read">▶ Lectura</button><button type="button" class="retro-button" data-action="bus-mode" data-mode="write">◀ Escritura</button></div>
            <div class="bus-stage" id="hardwareBusStage"><div class="data-bus"><span>CPU</span><i>══ DIRECCIONES ══▶</i><span>RAM</span><i>◀══ DATOS ═════▶</i><span>UC</span><i>══ CONTROL ═══▶</i></div><p class="muted">Direcciones: dónde · Datos: qué · Control: leer/escribir y cuándo.</p></div>
        </section>`;
}

function validateHardware(playFeedback = false) {
    const result = appContent.querySelector('#hardwareResult');
    if (!result) return;
    const profile = appContent.querySelector('#pcProfile').value;
    const pcCase = appContent.querySelector('#caseSize').value;
    const board = appContent.querySelector('#boardSize').value;
    const boardRam = appContent.querySelector('#boardRam').value;
    const ram = appContent.querySelector('#ramType').value;
    const capacity = Number(appContent.querySelector('#ramCapacity').value);
    const channel = appContent.querySelector('#ramChannel').value;
    const drive = appContent.querySelector('#driveType').value;
    const slot = appContent.querySelector('#m2Slot').value;
    const issues = [];
    const notes = [];
    const fits = pcCase === 'ATX' || (pcCase === 'Micro-ATX' && board !== 'ATX') || (pcCase === 'Mini-ITX' && board === 'Mini-ITX');
    if (!fits) issues.push(`${board} no cabe en un gabinete ${pcCase}. Los gabinetes pequeños limitan el factor de forma de la placa.`);
    if (boardRam !== ram) issues.push(`La placa admite ${boardRam}, pero seleccionaste ${ram}. DDR4 y DDR5 tienen conectores/compatibilidad distintos y no se pueden intercambiar en la misma ranura.`);
    if (drive === 'nvme-m' && slot !== 'M') issues.push('El SSD M.2 con llave M necesita una ranura M compatible con NVMe; el tipo de conector y el protocolo deben coincidir.');
    if (drive === 'sata-bm' && slot === 'none') issues.push('Elegiste un SSD M.2 SATA B+M, pero la placa seleccionada no tiene ranura M.2. Usa una ranura compatible o un SSD SATA de 2.5 pulgadas.');
    if (profile === 'gaming' && capacity < 16) notes.push('Gaming: 8 GB pueden limitar juegos actuales y provocar paginación; considera 16–32 GB según el juego.');
    if (profile === 'render' && capacity < 32) notes.push('Render/servidor: 32 GB o más suelen dar margen para cargas pesadas; verifica el consumo real del proyecto.');
    if (profile !== 'office' && channel === 'single') notes.push('Un solo canal reduce el ancho de banda de memoria frente a dual channel (con módulos y ranuras emparejados).');
    if (drive === 'hdd' && profile !== 'office') notes.push('Un HDD es válido para capacidad, pero su latencia puede ralentizar cargas; un SSD ayuda con arranque y lectura aleatoria.');
    if (drive === 'sata-bm' && slot === 'M') notes.push('La forma B+M puede encajar en una ranura M, pero confirma en el manual que admita el protocolo SATA; forma física no garantiza protocolo.');
    const status = issues.length ? 'build-fail' : notes.length ? 'build-warn' : 'build-pass';
    if (playFeedback) playSound(issues.length ? 'criticalStop' : notes.length ? 'exclamation' : 'asterisk');
    result.innerHTML = `<span class="build-status ${status}">${issues.length ? '⛔ INCOMPATIBLE' : notes.length ? '⚠ REVISAR PERFIL' : '✓ CONFIGURACIÓN COHERENTE'}</span><ul>${[...issues, ...notes].map((item) => `<li>${item}</li>`).join('') || '<li>Factor de forma, tipo de memoria y almacenamiento son coherentes para el perfil seleccionado. Consulta los manuales de placa y gabinete para confirmar detalles.</li>'}</ul><p class="muted">RAM ${ram} ${capacity} GB · ${channel === 'dual' ? 'dual channel' : 'single channel'} · placa ${board}/${boardRam} · perfil ${profileLabel(profile)}.</p>`;
}

function profileLabel(profile) {
    return { office: 'oficina', gaming: 'gaming', render: 'servidor/render' }[profile];
}

function calculateBandwidth() {
    const frequency = Number(appContent.querySelector('#busFrequency').value);
    const width = Number(appContent.querySelector('#busWidth').value);
    const result = appContent.querySelector('#bandwidthResult');
    if (frequency <= 0 || width <= 0) {
        playSound('exclamation');
        result.innerHTML = '<strong>Introduce valores mayores que cero.</strong>';
        return;
    }
    const mb = frequency * width / 8;
    const slider = appContent.querySelector('[data-bandwidth-slider="frequency"]');
    if (slider && frequency >= 100 && frequency <= 2000) {
        slider.value = Math.round(frequency / 100) * 100;
        appContent.querySelector('#busFrequencyValue').textContent = `${frequency} MHz`;
        appContent.querySelector('#bandwidthGraph').style.setProperty('--chart-value', `${Math.min(100, mb / 16000 * 100)}%`);
    }
    result.innerHTML = `<span class="result-label">ANCHO DE BANDA TEÓRICO · 1 TRANSFERENCIA POR CICLO</span><strong class="big-result">${mb.toLocaleString('es')} MB/s <small>(${(mb / 1000).toFixed(2)} GB/s)</small></strong><p>${frequency} MHz × ${width} bits ÷ 8 bits/byte = ${mb.toLocaleString('es')} MB/s. Si hay varias transferencias por ciclo, multiplica por ellas; el rendimiento real también depende del protocolo y la contención.</p>`;
}

function renderBusMode(mode) {
    const stage = appContent.querySelector('#hardwareBusStage');
    if (stage) {
        stage.dataset.mode = mode;
        stage.querySelector('p').textContent = mode === 'read'
            ? 'LECTURA: CPU coloca dirección → UC activa READ → RAM devuelve datos por el bus de datos.'
            : 'ESCRITURA: CPU coloca dirección y datos → UC activa WRITE → RAM guarda los datos.';
        stage.classList.remove('is-flowing');
        void stage.offsetWidth;
        stage.classList.add('is-flowing');
    }
    const archStage = appContent.querySelector('#busStage');
    if (archStage && (mode === 'von' || mode === 'harvard')) renderBusModeArch(mode);
}

function renderBusModeArch(mode) {
    const isHarvard = mode === 'harvard';
    const stage = appContent.querySelector('#busStage');
    appContent.querySelectorAll('[data-action="bus-mode"]').forEach((button) => button.classList.toggle('is-selected', button.dataset.mode === mode));
    stage.innerHTML = `<div class="architecture-diagram ${isHarvard ? 'harvard' : 'von'}"><div class="arch-memory"><span>📦</span><strong>${isHarvard ? 'Memoria de instrucciones' : 'Memoria compartida'}</strong></div><div class="arch-bus">${isHarvard ? '<span class="bus-lane instruction-lane">INSTRUCCIÓN → CPU</span><span class="bus-lane data-lane">DATO → CPU</span><span class="parallel-note">AMBOS EN PARALELO</span>' : '<span class="bus-lane instruction-lane">INSTRUCCIÓN ↔ DATO · MISMO BUS</span><span class="bus-dot">UN TURNO A LA VEZ</span>'}</div><div class="arch-cpu"><span>🧠</span><strong>CPU</strong><small>UC + ALU</small></div><div class="arch-memory data-memory"><span>🗃️</span><strong>${isHarvard ? 'Memoria de datos' : 'Misma memoria'}</strong></div><p class="architecture-note">${isHarvard ? 'Dos rutas físicas separan las memorias: mientras una instrucción viaja a la CPU, un dato puede viajar por la otra.' : 'Instrucciones y datos comparten ruta: si ambos necesitan el bus, esperan su turno. Ese límite se conoce como cuello de botella de Von Neumann.'}</p><button type="button" class="retro-button" data-action="bus-mode" data-mode="${isHarvard ? 'von' : 'harvard'}">Cambiar arquitectura</button></div>`;
}

function renderCpuApp() {
    return `${appIntro('PILAR 04 · UNIDADES 2.3 Y 2.4', 'La CPU: una cocina que nunca se detiene', 'Avanza paso a paso. Sigue una suma desde la RAM, por los registros y la ALU, hasta su destino.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">FETCH → DECODE → EXECUTE → STORE</span><h3>Instrucción de misión: ADD 5, 3 → RAM[200]</h3></div><span class="pixel-stamp">CPU</span></div>
            <div class="cpu-track" id="cpuTrack"></div><div class="cpu-step-card" id="cpuStepCard"></div>
            <div class="button-row"><button type="button" class="retro-button" data-action="cpu-reset">↺ Reiniciar ciclo</button><button type="button" class="retro-button primary-button" data-action="cpu-next" id="cpuNext">Siguiente micro-paso →</button></div>
            <p class="muted">PC: contador de programa · IR: registro de instrucción · MAR: dirección de memoria · MDR: dato transferido · Acumulador: resultado temporal.</p>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">ANALIZADOR DE MEMORIA</span><h3>Latencia RAM: el tiempo sí importa</h3></div><span class="pixel-stamp">ns</span></div>
            <div class="control-grid"><label>Frecuencia efectiva (MT/s)<input id="ramRate" type="number" min="1" value="3200"></label><label>Latencia CAS (CL)<input id="ramCas" type="number" min="1" value="16"></label></div>
            <label class="slider-control">Frecuencia efectiva <output id="memoryRateValue">3200 MT/s</output><input type="range" min="1600" max="6400" step="200" value="3200" data-memory-slider></label>
            <div class="retro-chart" id="memoryGraph" aria-label="Gráfico comparativo de latencia"><span class="chart-caption">Latencia CAS estimada</span><div class="chart-track"><i></i></div></div>
            <button type="button" class="retro-button" data-action="memory-calc">Calcular latencia real</button><div class="result-box" id="memoryResult" aria-live="polite"></div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">DIRECCIONAMIENTO</span><h3>¿Dónde vive el dato?</h3></div><span class="pixel-stamp">EA</span></div>
            <div class="control-grid three-col"><label>Dirección base A (decimal)<input id="baseAddress" type="number" min="0" value="4096"></label><label>Índice R (decimal)<input id="indexAddress" type="number" min="0" value="24"></label><label>Segmento x86 (hex)<input id="segmentAddress" type="text" value="1234"></label><label>Desplazamiento (hex)<input id="offsetAddress" type="text" value="00A0"></label></div>
            <button type="button" class="retro-button" data-action="address-calc">Calcular direcciones</button><div class="result-box" id="addressResult" aria-live="polite"></div>
        </section>`;
}

function renderCpuStep() {
    appContent.querySelector('#cpuTrack').innerHTML = cpuSteps.map((step, index) => `<div class="cpu-track-step ${index < cpuStepIndex ? 'is-done' : ''} ${index === cpuStepIndex ? 'is-current' : ''}"><span>${index < cpuStepIndex ? '✓' : `0${index + 1}`}</span><small>${step.name.split(' · ')[0]}</small></div>`).join('');
    const step = cpuSteps[cpuStepIndex];
    appContent.querySelector('#cpuStepCard').innerHTML = `<span class="result-label">MICRO-PASO ${cpuStepIndex + 1} DE ${cpuSteps.length}</span><h4>${step.name}</h4><p>${step.unit}</p><div class="register-flow">${step.registers.split(' → ').map((register) => `<span>${register}</span>`).join('<b>→</b>')}</div><code>${step.values}</code>`;
    const next = appContent.querySelector('#cpuNext');
    next.disabled = cpuStepIndex === cpuSteps.length - 1;
    next.textContent = cpuStepIndex === cpuSteps.length - 1 ? 'Ciclo completado ✓' : 'Siguiente micro-paso →';
}

function calculateMemory() {
    const ramRate = appContent.querySelector('#ramRate');
    if (ramRate) {
        const rate = Number(ramRate.value);
        const cas = Number(appContent.querySelector('#ramCas').value);
        const output = appContent.querySelector('#memoryResult');
        if (rate <= 0 || cas <= 0) {
            playSound('exclamation');
            output.innerHTML = '<strong>MT/s y CL deben ser mayores que cero.</strong>';
            return;
        }
        const cycle = 2000 / rate;
        const latency = cycle * cas;
        const slider = appContent.querySelector('[data-memory-slider]');
        if (slider && rate >= 1600 && rate <= 6400) {
            slider.value = Math.round(rate / 200) * 200;
            appContent.querySelector('#memoryRateValue').textContent = `${rate} MT/s`;
            appContent.querySelector('#memoryGraph').style.setProperty('--chart-value', `${Math.min(100, latency / 20 * 100)}%`);
        }
        output.innerHTML = `<span class="result-label">LATENCIA CAS ESTIMADA</span><strong class="big-result">${latency.toFixed(2)} ns</strong><p>DDR transfiere dos veces por ciclo: reloj real ≈ ${rate} ÷ 2 = ${(rate / 2).toFixed(0)} MHz. Tiempo de ciclo ≈ 1 ÷ ${(rate / 2).toFixed(0)} MHz = ${cycle.toFixed(3)} ns. Latencia CAS ≈ ${cas} × ${cycle.toFixed(3)} ns. Es una estimación CAS; no incluye toda la latencia del sistema.</p>`;
        return;
    }
    calculateAddresses();
}

function calculateAddresses() {
    const base = Number(appContent.querySelector('#baseAddress').value);
    const index = Number(appContent.querySelector('#indexAddress').value);
    const segmentText = appContent.querySelector('#segmentAddress').value.trim();
    const offsetText = appContent.querySelector('#offsetAddress').value.trim();
    const segment = Number.parseInt(segmentText, 16);
    const offset = Number.parseInt(offsetText, 16);
    const output = appContent.querySelector('#addressResult');
    if ([base, index, segment, offset].some((value) => !Number.isFinite(value) || value < 0)) {
        playSound('programError');
        output.innerHTML = '<strong>Revisa las direcciones: usa enteros positivos y hexadecimal válido para segmento/desplazamiento.</strong>';
        return;
    }
    output.innerHTML = `<div class="result-columns"><article><span>DIRECCIONAMIENTO INDEXADO</span><strong>EA = A + R = ${base + index}</strong><small>${base} + ${index} (bytes)</small></article><article><span>SEGMENTO:DESPLAZAMIENTO x86</span><strong>0x${(segment * 16 + offset).toString(16).toUpperCase()}</strong><small>(${segmentText}₁₆ × 16) + ${offsetText}₁₆ = 0x${(segment * 16 + offset).toString(16).toUpperCase()}</small></article></div><p class="muted">El modo real x86 calcula la dirección física como segmento × 16 + desplazamiento.</p>`;
}

function renderStorageApp() {
    return `${appIntro('PILAR 05 · UNIDADES 2.5, 3 Y 4', 'Los datos no se cuidan solos', 'Compara cómo guardan bits las unidades y diseña un respaldo que sobreviva a un mal día.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">SSD NAND · BITS POR CELDA</span><h3>¿Cuántos estados caben en cada celda?</h3></div><span class="pixel-stamp">NAND</span></div>
            <div class="flash-selector"><button class="is-selected" type="button" data-action="flash" data-flash="SLC">SLC</button><button type="button" data-action="flash" data-flash="MLC">MLC</button><button type="button" data-action="flash" data-flash="TLC">TLC</button><button type="button" data-action="flash" data-flash="QLC">QLC</button></div>
            <div class="flash-result" id="flashResult"></div>
            <div class="storage-compare"><article><span>🧲 HDD</span><p>Guarda bits como cambios magnéticos en platos giratorios. Gran capacidad; partes móviles y acceso mecánico.</p></article><article><span>⚡ SSD NAND</span><p>Guarda carga eléctrica en celdas sin partes móviles. SLC→QLC guarda más bits/celda, normalmente con menor resistencia de escritura.</p></article></div>
            <div class="control-grid"><label>Tiempo sin energía (meses)<input id="retentionMonths" type="number" min="0" max="120" value="12"></label><label>Temperatura de almacenamiento<select id="retentionTemperature"><option value="25">Fresca · 25 °C</option><option value="40">Templada · 40 °C</option><option value="55">Caliente · 55 °C</option></select></label></div>
            <label class="slider-control">Meses sin energía <output id="retentionValue">12 meses</output><input type="range" min="0" max="120" step="1" value="12" data-retention-slider></label>
            <div class="retro-chart risk-chart" id="retentionGraph" aria-label="Indicador heurístico de riesgo de retención"><span class="chart-caption">Tendencia educativa de riesgo</span><div class="chart-track"><i></i></div></div>
            <div class="result-box" id="retentionResult" aria-live="polite"></div>
            <button type="button" class="retro-button" data-action="bitrot-check">Simular verificación de checksum</button><div class="result-box" id="bitrotResult" aria-live="polite">Bit rot: un checksum puede detectar cambios accidentales, pero necesitas una copia íntegra para restaurar.</div>
            <p class="muted">El indicador de retención es una heurística educativa, no una garantía de duración: influyen temperatura, desgaste, uso y diseño del dispositivo.</p>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">AUDITOR DE RESPALDOS</span><h3>La regla 3-2-1-1-0</h3></div><span class="pixel-stamp">SAFE</span></div>
            <div class="backup-checks">
                <label><input type="checkbox" data-backup="copies"> 3 copias de los datos</label>
                <label><input type="checkbox" data-backup="media"> 2 tipos de medio</label>
                <label><input type="checkbox" data-backup="offsite"> 1 copia fuera del sitio</label>
                <label><input type="checkbox" data-backup="immutable"> 1 copia offline o inmutable</label>
                <label><input type="checkbox" data-backup="verified"> 0 errores: verificación/restauración probada</label>
            </div>
            <button type="button" class="retro-button" data-action="backup-audit">Auditar mi estrategia</button><div class="result-box" id="backupResult" aria-live="polite">Marca lo que ya tienes y busca los eslabones débiles.</div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">CRISIS LAB · CASOS CLÍNICOS</span><h3>Diagnostica antes de cambiar piezas</h3></div><span class="pixel-stamp">SOS</span></div>
            <div class="control-grid"><label>Caso<select id="diagnosisCase"><option value="boot">01 · No completa POST</option><option value="ssd">02 · SSD degradado</option><option value="bus">03 · Conflicto de buses</option><option value="memory">04 · Render lento</option></select></label><label>¿Cuál es tu diagnóstico?<select id="diagnosisAnswer"></select></label></div>
            <button type="button" class="retro-button" data-action="diagnose">Emitir diagnóstico</button><div class="result-box" id="diagnosisResult" aria-live="polite"></div>
        </section>`;
}

function initStorageApp() {
    const content = appContent;
    selectFlash('TLC');
    const updateRetention = () => renderRetention(content);
    content.querySelector('#retentionMonths').addEventListener('input', updateRetention);
    content.querySelector('#retentionTemperature').addEventListener('change', updateRetention);
    const caseSelect = content.querySelector('#diagnosisCase');
    const answerSelect = content.querySelector('#diagnosisAnswer');
    const updateAnswers = () => {
        answerSelect.innerHTML = diagnosisCases[caseSelect.value].answers.map((answer, index) => `<option value="${index}">${answer}</option>`).join('');
    };
    caseSelect.addEventListener('change', updateAnswers);
    updateAnswers();
    updateRetention();
}

function selectFlash(type) {
    const details = {
        SLC: ['1 bit', '2 estados por celda', 'Mayor resistencia de escritura y coste por bit; habitual en usos especializados.'],
        MLC: ['2 bits', '4 estados por celda', 'Más capacidad que SLC; resistencia intermedia según implementación.'],
        TLC: ['3 bits', '8 estados por celda', 'Más densidad; controlador y nivelación de desgaste ayudan a gestionar escrituras.'],
        QLC: ['4 bits', '16 estados por celda', 'Alta densidad y menor coste por bit; resistencia de escritura generalmente menor.']
    };
    appContent.querySelectorAll('[data-flash]').forEach((button) => button.classList.toggle('is-selected', button.dataset.flash === type));
    const [bits, states, description] = details[type];
    appContent.querySelector('#flashResult').innerHTML = `<strong>${type} · ${bits}</strong><span>${states}</span><p>${description}</p>`;
    renderRetention(appContent);
}

function renderRetention(content) {
    const months = Number(content.querySelector('#retentionMonths').value);
    const temperature = Number(content.querySelector('#retentionTemperature').value);
    const selected = content.querySelector('.flash-selector .is-selected').dataset.flash;
    const bits = { SLC: 1, MLC: 2, TLC: 3, QLC: 4 }[selected];
    const score = Math.max(0, months) / 24 + Math.max(0, temperature - 25) / 30 + (bits - 1) * 0.35;
    const level = score < 1 ? 'MENOR' : score < 2 ? 'ELEVADA' : 'MAYOR';
    const className = score < 1 ? 'build-pass' : score < 2 ? 'build-warn' : 'build-fail';
    const slider = content.querySelector('[data-retention-slider]');
    if (slider && months >= 0 && months <= 120) {
        slider.value = months;
        content.querySelector('#retentionValue').textContent = `${months} meses`;
        content.querySelector('#retentionGraph').style.setProperty('--chart-value', `${Math.min(100, score / 3 * 100)}%`);
    }
    content.querySelector('#retentionResult').innerHTML = `<span class="build-status ${className}">TENDENCIA DE RIESGO: ${level}</span><p>${selected} · ${months} meses · ${temperature} °C. Cuantas más cargas por celda, más sensible suele ser la retención al desgaste; el calor y el tiempo elevan el riesgo. Mantén varias copias y verifica su integridad.</p>`;
}

function auditBackup() {
    const checks = [...appContent.querySelectorAll('[data-backup]')];
    const missing = checks.filter((check) => !check.checked).map((check) => check.parentElement.textContent.trim());
    const output = appContent.querySelector('#backupResult');
    playSound(missing.length ? 'exclamation' : 'asterisk');
    output.innerHTML = missing.length
        ? `<span class="build-status build-warn">${checks.length - missing.length}/5 CAPAS CUBIERTAS</span><p>Tu siguiente mejora:</p><ul>${missing.map((item) => `<li>${item}</li>`).join('')}</ul><p>Ensaya una restauración: una copia sin probar es una esperanza, no un respaldo verificado.</p>`
        : '<span class="build-status build-pass">✓ REGLA COMPLETA</span><p>¡Buen trabajo! Mantén copias con permisos separados y prueba restauraciones periódicamente.</p>';
}

function diagnoseCase() {
    const id = appContent.querySelector('#diagnosisCase').value;
    const answer = Number(appContent.querySelector('#diagnosisAnswer').value);
    const current = diagnosisCases[id];
    const correct = answer === current.correct;
    playSound(correct ? 'asterisk' : 'criticalStop');
    appContent.querySelector('#diagnosisResult').innerHTML = `<span class="build-status ${correct ? 'build-pass' : 'build-fail'}">${correct ? '✓ DIAGNÓSTICO ACERTADO' : '✕ NO ES LA CAUSA RAÍZ'}</span><p>${current.explanation}</p>`;
}

function renderSystemsApp() {
    return `${appIntro('PILAR 06 · SISTEMAS OPERATIVOS', 'Del clic al silicio: el SO hace de traductor', 'Pide un recurso protegido y observa cómo la llamada al sistema cruza de usuario a núcleo.')}
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">CAPAS · KERNEL · SYSTEM CALLS</span><h3>Un viaje con control de acceso</h3></div><span class="pixel-stamp">RING</span></div>
            <div class="layer-stack"><div class="os-layer user-layer"><strong>👤 MODO USUARIO</strong><span>Aplicación: ${'"'}Editor${'"'}</span><small>Permisos limitados · no toca hardware directamente</small></div><div class="layer-arrow">↓ llamada al sistema / interrupción controlada ↓</div><div class="os-layer kernel-layer"><strong>🛠️ MODO SUPERVISOR · KERNEL + DRIVERS</strong><span>Valida permisos y coordina el recurso</span><small>El SO realiza el trabajo privilegiado</small></div><div class="layer-arrow">↓ instrucción / controlador ↓</div><div class="os-layer hardware-layer"><strong>💽 HARDWARE</strong><span>Disco · red · memoria · CPU</span></div></div>
            <div class="button-row"><button type="button" class="retro-button" data-action="syscall" data-call="file">📄 Leer archivo</button><button type="button" class="retro-button" data-action="syscall" data-call="network">🌐 Usar la red</button></div>
            <div class="result-box" id="syscallResult" aria-live="polite">Elige una solicitud para lanzar una llamada al sistema.</div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">PROGRAMA ≠ PROCESO</span><h3>De receta en disco a tarea viva</h3></div><span class="pixel-stamp">RAM</span></div>
            <div class="program-process" id="processModel"><article><span>📀 PROGRAMA</span><strong>Archivo estático en disco</strong><p>Instrucciones y datos guardados; todavía no consume un turno de CPU.</p></article><div class="process-arrow">→ doble clic →</div><article><span>🧠 PROCESO</span><strong>Instancia en ejecución</strong><p>Espacio virtual, páginas en RAM o swap y un quantum del planificador.</p></article></div>
            <label class="slider-control">Duración del quantum <output id="quantumValue">10 ms</output><input type="range" min="2" max="20" step="1" value="10" data-quantum-slider></label>
            <div class="retro-chart" id="quantumGraph" aria-label="Duración seleccionada del quantum"><span class="chart-caption">Tiempo de CPU asignado</span><div class="chart-track"><i></i></div></div>
            <button type="button" class="retro-button" data-action="process-toggle">Simular quantum de CPU</button><div class="result-box" id="processResult">El programa espera en disco. Inícialo para crear un proceso.</div>
        </section>
        <section class="lab-panel">
            <div class="panel-heading"><div><span class="eyebrow">DECISIONES DE INGENIERÍA</span><h3>Elige SO y sistema de archivos</h3></div><span class="pixel-stamp">¿QUÉ INSTALO?</span></div>
            <div class="control-grid three-col">
                <label>Escenario<select id="osScenario" data-os><option value="desktop">PC de escritorio</option><option value="cloud">Servidor nube con Docker/WSL</option><option value="mobile">Dispositivo móvil</option><option value="critical">Control crítico / embebido</option></select></label>
                <label>SO elegido<select id="osChoice" data-os><option>Windows</option><option>GNU/Linux</option><option>macOS</option><option>Android / iOS</option><option>FreeRTOS / QNX</option></select></label>
                <label>Sistema de archivos<select id="fsChoice" data-os><option>NTFS</option><option>ext4</option><option>FAT32</option></select></label>
            </div>
            <div class="result-box" id="osResult" aria-live="polite"></div>
        </section>`;
}

function renderSystemCall(call) {
    const action = call === 'file' ? 'leer el archivo' : 'enviar una solicitud por la red';
    const syscall = call === 'file' ? 'open() → read()' : 'socket() → send()';
    appContent.querySelector('#syscallResult').innerHTML = `<div class="syscall-steps"><span>1 · App solicita ${action}</span><b>→</b><span>2 · ${syscall} cruza la API</span><b>→</b><span>3 · Kernel valida permisos</span><b>→</b><span>4 · Driver accede al dispositivo</span><b>→</b><span>5 · Resultado regresa a modo usuario</span></div><p>La aplicación no ejecuta una instrucción privilegiada directamente: pide el servicio y el SO media el acceso.</p>`;
}

function toggleProcessModel(button) {
    const model = appContent.querySelector('#processModel');
    const running = model.classList.toggle('is-running');
    button.textContent = running ? 'Pausar proceso' : 'Simular quantum de CPU';
    appContent.querySelector('#processResult').innerHTML = running
        ? '<strong>Quantum 1/4: Editor recibe CPU.</strong><p>El proceso tiene contexto, memoria virtual y páginas residentes o intercambiadas (swap). Al agotarse el quantum, el planificador puede ceder CPU a otro proceso.</p>'
        : '<strong>Proceso pausado; programa sigue guardado.</strong><p>El planificador conserva el contexto para reanudarlo en otro quantum.</p>';
}

function updateOsRecommendation() {
    const scenarioElement = appContent.querySelector('#osScenario');
    if (!scenarioElement) return;
    const scenario = scenarioElement.value;
    const os = appContent.querySelector('#osChoice').value;
    const fs = appContent.querySelector('#fsChoice').value;
    const recommendations = {
        desktop: { os: ['Windows', 'GNU/Linux', 'macOS'], fs: ['NTFS', 'ext4'], why: 'En escritorio prioriza compatibilidad con aplicaciones y dispositivos; NTFS es habitual en Windows, ext4 en GNU/Linux.' },
        cloud: { os: ['GNU/Linux', 'Windows'], fs: ['ext4', 'NTFS'], why: 'Para nube y contenedores, GNU/Linux es común y ext4 una opción sólida. WSL permite usar herramientas Linux desde Windows; valida la plataforma concreta.' },
        mobile: { os: ['Android / iOS'], fs: [], why: 'En móvil normalmente eliges el ecosistema y el sistema gestiona su almacenamiento interno; el usuario no selecciona FAT32/NTFS/ext4 para cada volumen.' },
        critical: { os: ['FreeRTOS / QNX'], fs: [], why: 'En un control crítico importan tiempo real, certificación y análisis de seguridad. ABS y equipos médicos requieren ingeniería y validación del fabricante; no se decide solo por el nombre del SO.' }
    };
    const advice = recommendations[scenario];
    const osOk = advice.os.includes(os);
    const fsOk = advice.fs.length === 0 || advice.fs.includes(fs);
    const result = appContent.querySelector('#osResult');
    result.innerHTML = `<span class="build-status ${osOk && fsOk ? 'build-pass' : 'build-warn'}">${osOk && fsOk ? '✓ ELECCIÓN RAZONABLE' : '⚠ REVISA LA ELECCIÓN'}</span><p>${advice.why}</p><p><b>Tu combinación:</b> ${os} + ${fs}. ${osOk ? 'El SO encaja con este escenario.' : `Considera: ${advice.os.join(' o ')}.`} ${advice.fs.length ? (fsOk ? 'El sistema de archivos es una opción coherente.' : `Considera ${advice.fs.join(' o ')}.`) : 'El sistema de archivos suele abstraerse o definirse por plataforma y requisito.'}</p><small>FAT32: alta compatibilidad, límite de 4 GiB por archivo. Elige considerando compatibilidad, permisos, journaling, integridad y plataforma.</small>`;
}
