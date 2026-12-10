// templates/TemplateFactory.js
import { utils } from "../utils/utils.js";

// Import all templates, renaming duplicates to prevent collisions
import { lists, list, archive, trash, settings  } from './screenConfigs/index.js';
import { list as sheetListConfig, filter } from './sheetConfigs/index.js';

// Create dedicated registry maps for each type
export const screenRegistry = {
  'lists': lists,
  'list': list,
  'archive': archive,
  'trash': trash,
  'settings': settings,
  
  'test':  {
    template: "test",
    getParams() {
      return {
        title: "test",
      }
    }
  },
};

const sheetRegistry = {
  'list': sheetListConfig,
  'filter': filter
};

export class ConfigFactory {
  static getScreenConfig(path) {
    const config = utils.getNested(screenRegistry, path);
    if (!config) console.warn(`Screen config "${path}" not found.`);
    return config;
  }

  static getSheetConfig(path) {
    const config = utils.getNested(sheetRegistry, path);
    if (!config) console.warn(`Sheet config "${path}" not found.`);
    return config;
  }
}