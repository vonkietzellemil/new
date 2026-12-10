import { StorageAPI } from "../../services/storage.js";

export const filter = {
  lists: {
    template: "filter",
    type: "side",
    getParams(context) {
    
      return {
        title: "Filter",
        formId: context.formId, // Inset form id of current page
        filter: [
          {
            label: "Favorite",
            value: "favorite",
          },
          {
            label: "other",
            value: "other",
          },
        ],
      }
    }
  },

  list: {
    template: "filter",
    type: "side",
    getParams(context) {

      return {
        title: "Title",
        
      }
    }
  },
};