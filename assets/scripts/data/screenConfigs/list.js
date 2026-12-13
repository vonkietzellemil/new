import { StorageAPI } from "../../services/storage.js";

export const list = {
  root: {
    template: "list",
    async getParams(context) {
      if (!context) {
        console.warn("Context is missing for the list.root screen (context.list)");
      }

      const list = context.list;
      const items = await StorageAPI.entries.getByList(list.id);

      return {
        title: list.name,
        items,
        allowCreate: ["entry", "section"],
      }
    }
  },
};