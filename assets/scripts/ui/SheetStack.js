import { states } from "../core/state.js";
import { TemplateFactory } from "../templates/TemplateFactory.js";

// ===============================
// Handles sheets
// ===============================
export class SheetStack {
  constructor(events, utils) {
    this.events = events;
    // this.templates = sheetTemplates;
    // this.configs = sheetConfigs;
    this.stack = [];
    this.utils = utils;
  }
  get top() { return this.stack[this.stack.length - 1]; }
  get prev() { return this.stack[this.stack.length - 2]; }
  get length() { return this.stack.length; }

  async addSheet({
    config,
    context,
    animation=false
  }) {
    return this.createSheet({
      type: config.type,
      sheetTemplate: config.template,
      params: await config.getParams(context),
      animation
    });
  }

  createSheet ({
    type,
    sheetTemplate,
    params,
    animation
  }) {
    const newSheet = document.createElement("div");
    newSheet.classList.add("sheet__wrapper", "hidden");

    if (type === "side") {
      newSheet.classList.add("side--sheet");
    }

    const sheet = TemplateFactory.getSheetTemplate(sheetTemplate)


    newSheet.innerHTML = `
      
      <div class="sheet__backdrop"></div>


      <div class="sheet">

        <div class="sheet__handle"></div>

          <h2>
            ${params.title}
          </h2>

          <div class="sheet__content">${sheet.getInnerHTML(params) || "content..."}</div>

          <button class="button button--secondary">Cancel</button>

        </div>
      </div>
    `;

    document.body.appendChild(newSheet);

    newSheet.querySelector(".sheet__backdrop").addEventListener("click", e => {
      this.pop();
    });

    if (sheet.init) {
      sheet.init({
        sheet: newSheet,
        params
      });
    }

    this.push(newSheet, animation);

    return newSheet;
  }

  push(sheetEl) {

    const backdrop = sheetEl.querySelector(".sheet__backdrop");
    const sheet = sheetEl.querySelector(".sheet");

    // Add drag gesture to sheet
    // new App.gestures.Drag({
    //   handle: sheet,
    //   direction: "vertical",
    //   deadzone: 10,
    //   thresholdDistance: 100,
    //   thresholdVelocity: 0.9,

    //   getElementsToAnimate() {
    //     return [
    //       backdrop,
    //       sheet
    //     ];
    //   },

    //   onMove({
    //     event: e,
    //     dx,
    //     dy,
    //     startX,
    //     startY,
    //   }) {
    //     if (dy <= 0) return;
    //     sheet.style.transform = `translateY(${dy}px)`;
    //     backdrop.style.opacity = 1 - 0;
    //   },
    //   onThresholdCrossed() {
    //     App.sheets.pop();
    //   },
    //   onThresholdNotCrossed() {
    //     App.sheets.snapBack();
    //   },
    // });

    this.stack.push(sheetEl);

    const depth = this.length;
    const scale = Math.max(0.92, 1 - depth * 0.04);

    if (!states.isSidebarOpen) {
      AppContent.style.transform = `scale(${scale})`;
    }

    requestAnimationFrame(() => {
      sheetEl.classList.remove("hidden");
    });

    setTimeout(() => {
    }, 300);
  }

  pop() {
    const currentSheet = this.top;
    this.remove(currentSheet);
  }

  clear() {
    this.stack.forEach(() => this.pop());    
  }

  remove(sheetEl) {
    sheetEl.classList.add("hidden");

    AppContent.style.transform = `scale(1)`;

    setTimeout(() => {
      sheetEl.remove();
      this.stack.pop();
    }, 400);
  }

  snapBack() {
    const currentSheet = this.top();

    const depth = App.sheets.stack.length;
    const scale = Math.max(0.92, 1 - depth * 0.04);

    if (!state.sidebarIsOpen) {
      AppContent.style.transform = `scale(${scale})`;
    }

    currentSheet.querySelector(".sheet").style.transform = "";
  }
}