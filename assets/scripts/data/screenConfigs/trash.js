import { StorageAPI } from "../../services/storage.js";

export const trash = {
  root: {
    template: "list",
    async getParams() {
      return {
        title: "Trash",
        items: await StorageAPI.lists.getDeleted(),
      }
    }
  },

  lists: {
    template: "list",
    getParams() {
      return {
        title: "Trash",
        items: StorageAPI.getItemsByParentId("deleted"),
      }
    }
  },

  entries: {
    template: "list",
    getParams() {
      return {
        title: "Trash",
        items: StorageAPI.getItemsByParentId("deleted"),
      }
    }
  },

  sections: {
    template: "list",
    getParams() {
      return {
        title: "Trash",
        items: StorageAPI.getItemsByParentId("deleted"),
      }
    }
  },
};