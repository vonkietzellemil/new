import { StorageAPI } from "../../services/storage.js";

export const lists = {
  root: {
    template: "list",
    async getParams() {
      return {
        title: "Lists",
        items: await StorageAPI.lists.getActive(),
        labels: [
          { name: "All", isDefault: true },
          { name: "Personal" },
          { name: "Work" },
        ],
      }
    }
  },
};