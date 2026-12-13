// Button.js
export function ButtonComponent({ 
  innerHTML = "Button", 
  onClick = null, 
  classes = [],
  navigate = null // Expects an Objekt, e.g. { config: SettingsScreen, action: 'push', type: 'screen' }
}, context = {}) {
  
  const button = document.createElement('button');
  if (classes.length > 0) button.classList.add(...classes);
  button.innerHTML = innerHTML;

  button.addEventListener('click', (event) => {
    if (navigate) {
      const screenWrapper = button.closest('[data-screen-stack-id]');
      const currentStackId = screenWrapper ? screenWrapper.dataset.screenStackId : 'main';

      button.dispatchEvent(new CustomEvent('navigate', {
        bubbles: true,
        detail: {
          action: navigate.action || 'push', // 'openSidebar', 'closeSidebar', 'push', 'pop', 'replace',
          
          context: navigate.context,
          configPath: navigate.target,      // The configuration path (String)
          type: navigate.type || 'screen',  // 'screen', 'modal', 'sheet', 'sidebar'
          stackId: currentStackId
        }
      }));
    }

    if (onClick) {
      onClick(event);
    }
  });

  return button;
}
