import { StorageAPI } from "../../services/storage.js";

export const archive = {
  root: {
    template: "list",
    async getParams() {
      return {
        title: "Archive",
        items: await StorageAPI.lists.getArchived(),
      }
    }
  },
};