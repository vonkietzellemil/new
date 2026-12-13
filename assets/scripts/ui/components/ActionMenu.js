// ActionMenu.js
export function ActionMenuComponent({ 
  btn,
  actions=[],
}) {
  if (!actions.length) return;

  const menu = document.createElement("div");
  menu.classList.add("");
  menu.innerHTML = actions.map(action => {
    return `
      <div>
        ${action.label}
        ${action.icon}
      </div>
    `;
  }).join();
  
  btn.addEventListener("click", () => {
    if (actions.length === 1){
      actions[0].action();
      return;
    }

    
  });

  

  return btn;
}
