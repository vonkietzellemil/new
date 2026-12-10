import { StorageAPI } from "../../services/storage.js";

export const lists = {
  root: {
    template: "list",
    getParams() {
      return {
        title: "Lists",
        items: StorageAPI.getItemsByParentId("root"),
        labels: [
          { name: "All", isDefault: true },
          { name: "Personal" },
          { name: "Work" },
        ],
      }
    }
  },
};