import { EVENTS } from "../core/constants.js";
import { states } from "../core/state.js";

import { ConfigFactory } from "../data/ConfigFactory.js";

import { ScreenStack } from "../ui/ScreenStack.js";
import { SheetStack } from "../ui/SheetStack.js";

export class UIManager {
  static #instance;

  constructor(events){
    UIManager.#instance = this;

    this.events = events;
    this.stacks = new Map();
    this.sheetStack = new SheetStack();

    // Elements
    this.sidebarEl = document.getElementById("sidebar");
    this.overlay = document.getElementById("pageOverlay");

    this.setupEventListeners();
  }
  setupEventListeners(){
    this.initSidebar();

    // Navigation events
    // ========================
    document.addEventListener('navigate', (event) => {
      // console.log("Navigate event received by UI Manager");
      const { action, configPath, context, type, screenStackId, animation=true } = event.detail;

      let config;
      if (type === "screen" && configPath){
        config = ConfigFactory.getScreenConfig(configPath);
      } else if (type === "sheet" && configPath){
        config = ConfigFactory.getSheetConfig(configPath);
      }

      if (type === 'modal') {
        this.modalStack.push(config); 
        return;
      }
      if (type === 'sheet') {
        this.sheetStack.addSheet({
          config
        });
        return;
      }

      const stack = this.stacks.get(screenStackId);
      if (!stack &&
          type === "screen" ||
          type === "sheet"
        ) {
        console.warn(`Stack with ID ${screenStackId} not found.`);
        return;
      }

      switch (action) {
        // Sidebar
        case 'closeSidebar':
          this.closeSidebar();
          break;
        case 'openSidebar':
          this.openSidebar();
          break;
        // Screen/Sheets
        case 'push':
          stack.addPage({
            config,
            context,
            animation
          });
          break;
        case 'pop':
          stack.pop({animation});
          break;
        case 'replace':
          // Useful for Login -> Dashboard (deletes the previous Screen from the stack)
          stack.replace(target);
          break;
        default:
          console.error(`Unknown navigation-action: ${action}`);
      }
    });
  }

  static getCurrentScreenstack = (id) => {
    return UIManager.#instance.stacks.get(id);
  }

  initSidebar(){
    const navBtns = this.sidebarEl.querySelectorAll(".sidebar-nav-option");
    navBtns.forEach(el => {
      el.addEventListener("click", () => {
        const config = el.getAttribute("data-targetConfigPath");

        this.stacks.get("main").clear();
        document.dispatchEvent(new CustomEvent('navigate', {
          bubbles: true,
          detail: {
            action: 'push',
            configPath: config,
            type: 'screen',
            screenStackId: "main",
            animation: false
          }
        }));

        navBtns.forEach(el => el.classList.remove("active"));
        el.classList.add("active");
        this.closeSidebar();
      });
    });

    this.overlay.addEventListener("click", () => {
      this.closeSidebar();
    });
  }
  openSidebar() {
    states.sidebarIsOpen = true;

    pagesContainer.style.transform =
      `translateX(${getPageOffset()}px) scale(${scale})`;
    // rotateY(-${rotate}deg)
    pagesContainer.style.borderRadius = "20px";
    

    pagesBackground.style.opacity = "1";
    pagesBackground.style.transform =
      `translateX(${getBackgroundOffset()}px) scale(${bgScale})`;

    this.overlay.classList.add("open");
  }
  closeSidebar() {
    states.sidebarIsOpen = false;

    pagesContainer.style.transform = "";
    pagesContainer.style.borderRadius = "";

    pagesBackground.style.opacity = "0";
    pagesBackground.style.transform =
      `translateX(0) scale(${bgScale})`;

    this.overlay.classList.remove("open");
  }
  toggleSidebar() {
    if (state.sidebarIsOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }
  updateSidebarProgress(progress) {
  
    pagesContainer.style.transform =`
      translateX(${getPageOffset() * progress}px)
      scale(${1 + progress * (scale - 1)})
    `;

    pagesContainer.style.borderRadius = borderRadius * progress + "px";


    const opacity = progress * bgOpacity;

    pagesBackground.style.transform = `
      translateX(${getBackgroundOffset() * progress}px)
      scale(${1 + progress * (bgScale - 1)})
    `;

    pagesBackground.style.opacity = opacity;
  }
}



// Helper functions

// ========================================================
// Sidebar logic
// ========================================================

// const rotate = 25;
const borderRadius = 20;
const scale = 0.75;
const gap = 20;
const bgScale = scale * 0.9;
const bgOpacity = 0.6;

function getBackgroundOffset() {
  const lostLeft = pagesContainer.clientWidth * (1 - bgScale) / 2;
  return sidebar.clientWidth - lostLeft;
}

function getPageOffset() {
  const W = pagesContainer.clientWidth;

  const lostLeft = W * (1 - scale) / 2;

  const bgOffset = getBackgroundOffset();
  const pageOffset = sidebar.clientWidth - lostLeft + gap;
  return pageOffset;
}