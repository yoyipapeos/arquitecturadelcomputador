const powerScreen = document.getElementById('powerScreen');
const powerButton = document.getElementById('powerButton');
const bootScreen = document.getElementById('bootScreen');
const bootMessage = document.getElementById('bootMessage');
const desktop = document.getElementById('desktop');
const bootProgress = document.getElementById('bootProgress');
const startButton = document.getElementById('startButton');
const startMenu = document.getElementById('startMenu');
const clock = document.getElementById('clock');

let isStarting = false;
let highestWindow = 1;

powerButton.addEventListener('click', startSystem);

function startSystem() {
    if (isStarting) return;
    isStarting = true;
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
    if (desktop.hidden === false) return;
    bootMessage.textContent = 'Cargando escritorio...';
    bootScreen.hidden = true;
    desktop.hidden = false;
    updateClock();
    window.setInterval(updateClock, 30_000);
}

function updateClock() {
    clock.textContent = new Intl.DateTimeFormat('es', {
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date());
}

function openWindow(windowId) {
    const appWindow = document.getElementById(windowId);
    if (!appWindow) return;

    appWindow.hidden = false;
    highestWindow += 1;
    appWindow.style.zIndex = String(highestWindow);
    closeStartMenu();
}

function closeStartMenu() {
    startMenu.hidden = true;
    startButton.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('.desktop-icon').forEach((icon) => {
    icon.addEventListener('dblclick', () => openWindow(icon.dataset.window));
    icon.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openWindow(icon.dataset.window);
        }
    });
});

document.querySelectorAll('[data-window]').forEach((button) => {
    if (button.classList.contains('desktop-icon')) return;
    button.addEventListener('click', () => openWindow(button.dataset.window));
});

document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => {
        const appWindow = document.getElementById(button.dataset.close);
        if (appWindow) appWindow.hidden = true;
    });
});

startButton.addEventListener('click', () => {
    const willOpen = startMenu.hidden;
    startMenu.hidden = !willOpen;
    startButton.setAttribute('aria-expanded', String(willOpen));
});

document.addEventListener('click', (event) => {
    if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target)) {
        closeStartMenu();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeStartMenu();
});

document.getElementById('shutDownButton').addEventListener('click', () => {
    closeStartMenu();
    desktop.hidden = true;
    powerScreen.hidden = false;
    powerScreen.classList.remove('is-starting');
    powerButton.disabled = false;
    isStarting = false;
});
