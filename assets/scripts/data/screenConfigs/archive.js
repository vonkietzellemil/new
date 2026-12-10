import { StorageAPI } from "../../services/storage.js";

export const archive = {
  root: {
    template: "list",
    getParams() {
      return {
        title: "Archive",
        items: StorageAPI.getItemsByParentId("archive"),
      }
    }
  },
};