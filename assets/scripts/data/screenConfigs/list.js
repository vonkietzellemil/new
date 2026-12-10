import { StorageAPI } from "../../services/storage.js";

export const list = {
  root: {
    template: "list",
    getParams(context) {
      
      const list = context.list;
      const items = StorageAPI.getItemsByParentId(list.id);

      return {
        title: list.name,
        items,
      }
    }
  },
};