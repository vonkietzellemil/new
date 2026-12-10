import { App } from "../../core/app.js";

export function emptyMessage() {
  const empty = document.createElement("div");
  empty.classList.add("empty")

  empty.innerHTML = `
    <div class="empty">

      <h3>
        No messages
      </h3>

      <p>
        Your inbox is empty.
      </p>

      <button class="button button--primary">
        ${"Create new"}
      </button>

    </div>
  `;


  const callToActionBtn = empty.querySelector(".button");
  callToActionBtn.addEventListener("click", () => {
    App.sheets.newSheet({ config: App.sheets.configs.list.create });
  });

  return empty;
}