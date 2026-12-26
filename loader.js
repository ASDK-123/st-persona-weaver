import './index.js';

const WAND_BUTTON_ID = 'pw_persona_wand_btn';

function addPersonaWandButton() {
    const container = document.getElementById('extensionsMenu');
    if (!container || document.getElementById(WAND_BUTTON_ID)) return;

    const button = document.createElement('div');
    button.id = WAND_BUTTON_ID;
    button.className = 'list-group-item flex-container flexGap5 interactable';
    button.title = '打开 User 人设生成器';
    button.setAttribute('role', 'button');
    button.tabIndex = 0;

    const icon = document.createElement('div');
    icon.className = 'fa-solid fa-wand-magic-sparkles extensionsMenuExtensionButton';

    const label = document.createElement('span');
    label.textContent = 'User 人设生成器';

    button.append(icon, label);

    const openCreator = () => {
        const sourceButton = document.getElementById('pw_persona_tool_btn');
        if (sourceButton) {
            sourceButton.click();
        } else {
            console.warn('[Persona Weaver] 原入口按钮尚未就绪，请刷新页面后重试。');
        }
    };

    button.addEventListener('click', openCreator);
    button.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openCreator();
        }
    });

    container.appendChild(button);
}

function initWandEntry() {
    addPersonaWandButton();

    const context = window.SillyTavern?.getContext?.();
    if (context?.eventSource && context?.eventTypes) {
        context.eventSource.on(context.eventTypes.APP_READY, addPersonaWandButton);
        context.eventSource.on(context.eventTypes.MOVABLE_PANELS_RESET, addPersonaWandButton);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWandEntry, { once: true });
} else {
    initWandEntry();
}
