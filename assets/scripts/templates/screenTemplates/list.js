import { ButtonComponent } from "../../ui/components/ButtonComponent.js";

import { renderCollection } from "../../ui/components/items.js"
import { filterTemplate as filter } from "../sheetTemplates/filter.js";

import { UIManager } from "../../managers/UIManager.js";

// Testing
import { labels, lists, sections, entries, ordering } from "../../data/TestData.js";

export const listTemplate = {
  getInnerHTML({ title, labels}, context) {
    const hiddenFormId = crypto.randomUUID();
    const randomLabelRadio = crypto.randomUUID();

    const page = `
      <div class="page-header">
        
        <div class="title-wrapper"> 
          <h2 class="title">${title}</h2>
        </div>
          

        <div class="searchbar-wrapper">
          <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
          </svg>
          <input class="input searchbar" placeholder="Search">
        </div>
        

        ${
          labels
            ?
              `
                <div class="label-container">
                  ${labels.map(label => `
                    <label class="label">

                      <input
                        type="radio"
                        form="${hiddenFormId}"
                        name="label"
                        value="${label.name /* label.id (random id for the label on creation) */}"
                        ${label.isDefault && "checked"}
                      >

                      <p>${label.name}</p>

                    </label>
                  `).join('')}

                  <button class="label icon-button">

                    <p>+</p>

                  </button>
                </div>
              `
            :
              ""
        }
      </div>

      <div class="floating-actions-menu liquid-glass">
        <button class="button icon-button more">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-three-dots-vertical" viewBox="0 0 16 16">
            <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/>
          </svg>
        </button>

        <button class="button icon-button">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
        </button>
      </div>

      <form class="hidden-filter-form" id="${hiddenFormId}"></form>
      <div class="items-container"></div>
    `;

    return page;
  },  
  init({ page, params, context }) {
    const screenStackId = page.getAttribute("data-screenstack-id");
    const screenStackLength = UIManager.getCurrentScreenstack(screenStackId).length;

    const openSidebar = screenStackLength === 1
    const icon = openSidebar
      ? // Sidebar icon
      '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm280-80h280v-560H480v560Z"/></svg>'
      : // Back icon
        '<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M640-80 240-480l400-400 71 71-329 329 329 329-71 71Z"/></svg>';
    
    const openSideBarBtn = ButtonComponent({
      innerHTML: icon,
      classes: ["open-sidebar-button", "button", "icon-button"],
      navigate: {
        action: openSidebar ? "openSidebar" : "pop",
        type: openSidebar ? "sidebar" : "screen"
      }
    });

    const titleWrapper = page.querySelector(".title-wrapper");
    titleWrapper.prepend(openSideBarBtn);

    const createBtn = ButtonComponent({
      innerHTML: "add",
      classes: ["floating-action-button", "button", "icon-button", "liquid-glass"],
      navigate: {
        action: "push",
        target: "list.create",
        type: "sheet"
      }
    });
    page.append(createBtn);

    // const createSideBarBtn = ButtonComponent({
    //   innerHTML: icon,
    //   classes: ["open-sidebar-button", "button", "icon-button"],
    //   navigate: {
    //     action: "push",
    //     type: "screen",
    //     target: "lists.root",
    //   }
    // });

    // createBtn.append(createSideBarBtn);

    const filterForm = page.querySelector(".hidden-filter-form");
  
    const labels = page.querySelectorAll(".label");
    labels.forEach(labelEl => {
      labelEl.addEventListener("change", () => filterForm.requestSubmit());
    });

    filterForm.addEventListener("submit", e => {
      e.preventDefault();
      this.filterFormData = new FormData(filterForm);

      this.renderItems({ page, params })
    });

    const floatingActionsMenu = page.querySelector(".floating-actions-menu");
    floatingActionsMenu.querySelector(".more").addEventListener("click", () => {
      SheetStack.newSheet({
        config: ConfigFactory.getSheetConfig("lists.filter"),
        context: { formId: filterForm.id }
      });
    });

    this.filterFormData = new FormData(filterForm);
    this.renderItems({ page, params });
  },

  state: {
    filterFormData: null,
  },

  renderItems({ page, params}) {

    const container = page.querySelector(".items-container");
    // const items = params.items;

    const items = params.items;
  
    //  Add items to dom
    renderCollection({
      container,
      items,
      emptyMessage: true,

      filterFormData: this.filterFormData
    });
  },
};