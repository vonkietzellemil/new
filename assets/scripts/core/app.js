import { EVENTS } from "./constants.js";

import { EventEmitter } from "./EventEmitter.js";
import { utils } from "../utils/utils.js";
import { ConfigFactory } from "../data/ConfigFactory.js";

import { GestureManager } from "../managers/gestureManager.js";
import { UIManager } from "../managers/UIManager.js";
import { ScreenStack } from "../ui/ScreenStack.js";

export class App {
  constructor(){
    this.events = new EventEmitter();

    this.utils = utils;

    // this.gestureManager = new GestureManager(this.events);

    this.uiManager = new UIManager(this.events, this.utils);

    this.initApp();
  }
  initApp(){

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

    this.events.emit(EVENTS.APP_LOADED)
  }
}


export const VIEWS = {
  root: {
    parent: {
     view: "root",
     id: null,
    },
    
    screenConfig: "lists.root",
  },

  archive: {
    screenConfig: "lists.archive",
  },
  deleted: {
    page: {
      type: "lists",
      getParams() {
        return {
          title: "Trash",
        };
      },
    },
  },


  singleList: {
    page: "list",

    parent: {
     view: "root",
     id: null,
    },
  },
};