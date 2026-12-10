import { App } from "../../core/app.js";

export const filterTemplate = {
  getInnerHTML(params) {

    const list = params?.list;

    return `
      <div class="field">   
    
        <label>
          Query
        </label>

        <div class="searchbar-wrapper">
          <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
          </svg>
          <input class="input searchbar" name="query" placeholder="Search">
        </div>
  
      </div>
  
  
      ${
        params.filter ?
          `
            <div class="field">
        
              <label>
                Filter
              </label>
        
              <select class="select" name="filters" multiple>
                ${params.filter.map(filter => `
                  <option value="${filter.value }">
                    ${filter.label}
                  </option>
                `).join('')}
              </select>

            </div>
          `
          :
          ""
      }
  
      <div class="field">
  
        <label>
          Sort by
        </label>
  
        <div class="radio-group">
          <label class="radio">
            <input type="radio" name="sortBy" value="manual" ${"checked"}>
            <span class="radio__control"></span>
            <span>Manual</span>
          </label>
  
          <label class="radio">
            <input type="radio" name="sortBy" value="alphabetic">
            <span class="radio__control"></span>
            <span>Alphabetic</span>
          </label>
  
          <label class="radio">
            <input type="radio" name="sortBy" value="newest">
            <span class="radio__control"></span>
            <span>Newest first</span>
          </label>
        
        </div>
  
      </div>
    `;
  },

  init({sheet, params}) {

    const allInputEls = sheet.querySelectorAll("input, textarea, select");

    allInputEls.forEach(el => {
      el.setAttribute("form", params.formId);
    });

    allInputEls.forEach(el => el.addEventListener("change", () => {
      document.getElementById(params.formId).requestSubmit();
    }));

  }
};