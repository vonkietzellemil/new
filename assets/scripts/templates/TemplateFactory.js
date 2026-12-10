// templates/TemplateFactory.js
import { ButtonComponent } from "../ui/components/ButtonComponent.js";
import { utils } from "../utils/utils.js";

// Import all templates, renaming duplicates to prevent collisions
import { listTemplate as screenListTemplate, settingsTemplate } from './screenTemplates/index.js';
import { listTemplate as sheetListTemplate, filterTemplate } from './sheetTemplates/index.js';

// Create dedicated registry maps for each type
const screenRegistry = {
  'list': screenListTemplate,
  'settings': settingsTemplate,

  'test': {
      getInnerHTML({ title }) {

        return `
          <div class="page-header">
                
            <h2 class="title">${title || "Settings"}</h2>
            
            <div class="searchbar-container">
              <button class="open-sidebar-button button icon-button" onclick="App.pages.pop()">
                '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm280-80h280v-560H480v560Z"/></svg>'
              </button>
              <input class="input searchbar" placeholder="Search">
            </div>
          </div>

          <div class="scrollcontainer" style="touch-action: pan-y;">

          </div>
        `;
      },

      init({page, context}) {

        const container = page.querySelector(".scrollcontainer");
        const btn = ButtonComponent({ innerHTML: "Button1", classes: ["button--primary"], onClick(){context.uiManager.openSidebar()} });
        container.appendChild(btn);
      }
    }
};

const sheetRegistry = {
  'list': sheetListTemplate,
  'filter': filterTemplate
};

export class TemplateFactory {
  static getScreenTemplate(templateName) {
    const template = utils.getNested(screenRegistry, templateName);
    if (!template) console.warn(`Screen template "${templateName}" not found.`);
    return template;
  }

  static getSheetTemplate(templateName) {
    const template = utils.getNested(sheetRegistry, templateName);
    if (!template) console.warn(`Sheet template "${templateName}" not found.`);
    return template;
  }
}