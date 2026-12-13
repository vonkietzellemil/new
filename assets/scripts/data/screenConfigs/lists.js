import { StorageAPI } from "../../services/storage.js";

export const lists = {
  root: {
    template: "list",
    async getParams() {
      return {
        title: "Lists",
        items: await StorageAPI.lists.getActive(),
        allowCreate: ["entry", "section"],
        labels: await StorageAPI.labels.getAll(),
      }
    }
  },
};