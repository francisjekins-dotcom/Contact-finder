const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const searchResults = document.getElementById("search-results");
const misc = document.getElementById("misc");
const err = "Please enter a value";
const errorEl = document.createElement("p"); // I need to refactor this code so that the error message or function stand alone so it can be reused.

import { contactArr } from "./contactsData.js";
searchBtn.addEventListener("click", () => {
  if (searchInput.value) {
    render(contactArr, searchInput.value);
    errorEl.remove();
  } else {
    searchResults.textContent = "";
    error(err, misc);
  }
});

const error = (errorMsg, errorPosition) => {
  // const error = document.createTextNode(String(errorMsg));
  errorEl.style.color = "red";
  errorEl.style.marginBlock = "0";
  errorEl.textContent = errorMsg;
  errorPosition.appendChild(errorEl);
};

function render(contactArr, pattern) {
  searchResults.innerHTML = "";
  const keyWords = new RegExp(pattern, "i");
  const filtered = contactArr.filter((contact) => {
    return keyWords.test(contact.name);
  });
  filtered.forEach((contact) => {
    renderContact(contact);
  });
}
function renderContact(contactObj) {
  const { name, email, phone } = contactObj;
  let result = `<div class="search-result">
            <p>${name}</p>
            <p>${email}</p>
            <p>${phone}</p>
        </div>`;

  searchResults.innerHTML += result;
}

// const render = (value) => {
//     const searchi = value
//     const search = searchi.includes("yes")
//     console.log(search)
// }
