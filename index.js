const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const searchResults = document.getElementById("search-results");

import { contactArr } from "./contactsData.js";
searchBtn.addEventListener("click", () => {
  render(searchInput.value);
});
function render(names) {
  const keyWords = names;
  const filtered = contactArr.filter((names) => {
    return names.name === keyWords;
  });
  const map = filtered.map((x) => {
    return x;
  });
  let result = `<div class="search-result">
            <p>akdf Sam</p>
            <p>john@example.com</p>
            <p>123-456-7890</p>
        </div>`;

  searchResults.innerHTML += result;

  console.log(map);
}



// const render = (value) => {
//     const searchi = value
//     const search = searchi.includes("yes")
//     console.log(search)
// }
