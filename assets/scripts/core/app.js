import { EVENTS } from "./constants.js";

import { EventEmitter } from "./EventEmitter.js";
import { utils } from "../utils/utils.js";
import { ConfigFactory } from "../data/ConfigFactory.js";

import { UIManager } from "../managers/UIManager.js";
import { ScreenStack } from "../ui/ScreenStack.js";
import { StorageAPI } from "../services/storage.js";

export class App {
  constructor(){
    this.events = new EventEmitter();

    this.utils = utils;

    // this.gestureManager = new GestureManager(this.events);

    this.uiManager = new UIManager(this.events, this.utils);

    this.initApp();
  }
  async initApp(){

    this.uiManager.stacks.set("main", new ScreenStack("#pagesContainer", "main"));
    this.mainScreenStack = this.uiManager.stacks.get("main");
    // Create first screen
    // this.mainScreenStack.addPage({
    //   config: ConfigFactory.getScreenConfig("lists.root"),
    //   context: {
    //     uiManager: this,
    //   },
    //   animation: false
    // });

    document.dispatchEvent(new CustomEvent('navigate', {
      bubbles: true,
      detail: {
        action: 'push',

        configPath: "lists.root",
        type: 'screen',
        screenStackId: "main",
        animation: false
      }
    }));

    const list = await StorageAPI.lists.get("list-groceries");
    document.dispatchEvent(new CustomEvent('navigate', {
      bubbles: true,
      detail: {
        action: 'push',

        context: {list},
        configPath: "list.root",
        type: 'screen',
        screenStackId: "main",
        animation: true
      }
    }));
    this.events.emit(EVENTS.APP_LOADED)
  }
}