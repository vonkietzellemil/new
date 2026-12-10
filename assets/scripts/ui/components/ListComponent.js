import { ButtonComponent } from "./ButtonComponent.js";

export function ListComponent (listData, { query, titleMatch, entrySnippet, rowCount }, config, onclick=()=>{}){
  const row = document.createElement("div");
  row.classList.add("list-item", "draggable");
  row.dataset.id = listData.id;

  row.innerHTML = `
    <div class="deleted-label" style="display: none;">
      ${"12h" || StorageAPI.getTimeLeft(listData.purgeAt)}
    </div>


    <div class="drag-handle">
      ⋮⋮
    </div>

    <div class="list-main">

      <div class="list-content">
        <p class="list-title">${listData.name}</p>
        <p class="list-meta">${5} items • Last edited 2h ago</p>
      </div>

    </div>

    <div class="actions-container"></div>

    <svg class="restore-icon" style="display: none;" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M440-320h80v-166l64 62 56-56-160-160-160 160 56 56 64-62v166ZM280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Z"/></svg>

  `;

  row.addEventListener("click", (evt) => {
    onclick();
    const screenWrapper = row.closest('[data-screen-stack-id]');
    const currentStackId = screenWrapper ? screenWrapper.getAttribute("data-screen-stack-id") : 'main';

    row.dispatchEvent(new CustomEvent('screen-navigate', {
      bubbles: true,
      detail: {
        action: "push",
        configPath: "list.root",
        screenStackId: currentStackId,
        context: { list: listData},
      }
    }));
  });

  // Actions
  // =================================
  // Favorite button
  const favIcon = `<span class="material-icons">favorite</span>`;
  const favBtn = ButtonComponent({ innerHTML: favIcon, classes: ["favorite-btn"] })
  // More button
  const moreIcon = `<span class="material-icons">more_vert</span>`;
  const moreBtn = ButtonComponent({ innerHTML: moreIcon, classes: ["more-btn"] })

  const actionsContainer = row.querySelector(".actions-container");
  actionsContainer.append(favBtn, moreBtn);

  attachEvents(row, listData, config);
  return row;
}

function attachEvents(row, listData, config) {
  // Event listeners
  if (listData.parentId === "deleted" && listData.purgeAt) {
    row.classList.add("deleted");
  }

  if (listData.status?.favored) {
    row.querySelector(".favorite-btn").classList.add("active");
  }

  // if (SelectionManager.isSelected(item.id)) {
  //   row.classList.add("selected");
  // }
  
  row.addEventListener("click", (e) => {
    // if (SelectionManager.longPressTriggered) {
    //   SelectionManager.longPressTriggered = false;
    //   return;
    // }

    // if (SelectionManager.active && (e.target === row.querySelector(".favorite-icon") || e.target === row.querySelector(".favorite-icon path"))) {
    //   toggleFavoredList();
    //   return;
    // };

    // if (SelectionManager.active) {

    //   SelectionManager.toggle(
    //     row,
    //     list,
    //     config
    //   );

    //   return;
    // }

    App.pages.newPage({
      config: App.pages.configs.list.root,
      context: { list }
    });
  });

  // --- Edit ---
  row.querySelector(".more-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    
    App.sheets.newSheet({
      config: App.sheets.configs.list.edit,
      context: { list },
    });
  });


  row.querySelector(".favorite-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();

    toggleFavoredList();
  });

  // --- Open List ---
  row.querySelector(".open-btn")?.addEventListener("click", () => {
    AppRoute.toList(list);
  });

  // --- Delete Icon ---
  row.querySelector(".delete-icon-container")?.addEventListener("click", (e) => {
    e.stopPropagation();
    StorageAPI.moveItemtoTrash(list.id);
    renderCurrentView();
  });

  // --- Swipe to Delete ---
  // enableSwipeToDelete(row, () => {
  //   StorageAPI.moveItemtoTrash(list.id);
  //   renderCurrentView();
  //   return true;
  // });

  // --- Restore Icon ---
  row.querySelector(".restore-icon")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const confirmed = confirm(`Restore ${list.name} from trash?`);
    if (!confirmed) return;

    list.parentId = "root"
    StorageAPI.updateItem(list.id, { parentId: list.parentId });
    renderCurrentView();
    return true;
  });

  // --- Favorite icon ---
  function toggleFavoredList() {
    list.status.favored = !list.status.favored;

    if (list.status.favored) {
      row.querySelector(".favorite-btn").classList.add("heart-filled");
      row.querySelector(".favorite-btn").classList.add("active");
    } else {
      row.querySelector(".favorite-btn").classList.remove("heart-filled");
      row.querySelector(".favorite-btn").classList.remove("active");
    }

    StorageAPI.updateList(list.id, {
      status: {
        favored: list.status.favored,
        ...list.status
      },
    });
  }

  // enableSelection(row, item, config, container);
}