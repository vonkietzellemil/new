import { StorageAPI } from "../../services/storage.js";

export const list = {
  create: {
    template: "list.create",
    type: "bottom",
    getParams({ allowCreate=[] }) {
      return {
        title: "Title",
        allowCreate
      }
    }
  },

  edit: {
    template: "list.edit",
    type: "bottom",
    getParams({ list }) {

      return {
        title: list?.name || "Error, couldn't load list successfully",

        list: list || null,
      }
    }
  },
};