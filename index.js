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
  const filteredName = contactArr.filter((contact) => {
    return keyWords.test(contact.name);
  });
  const filteredEmail = contactArr.filter((contact) => {
    return keyWords.test(contact.email);
  });
  const filteredNumber = contactArr.filter((contact) => {
    return keyWords.test(contact.phone);
  });
  let allSearch = [];
  // if (filteredEmail !== filteredName && filteredEmail !== filteredNumber){
  //   allSearch.push(filteredEmail)
  // }
  if (filteredName === filteredNumber) {
    // allSearch = [...filteredName, "a"]
    allSearch.push(filteredName);
    console.log("yes");
  } else if (filteredName !== filteredNumber) {
    allSearch.push(filteredName);
    allSearch.push(filteredNumber);
    // allSearch = [...filteredNumber, "b"]
    // allSearch = [...filteredName]
    console.log("no");
  }
  if (filteredName === filteredEmail) {
    allSearch.push(filteredName);
    // allSearch = [...filteredName, "c"]
    console.log("ye");
  } else if (filteredName !== filteredEmail) {
    allSearch.push(filteredEmail);
    allSearch.push(filteredName);
    // allSearch = [...filteredEmail, "d"]
    // allSearch = [...filteredName]
    console.log("na");
  }
  if (filteredNumber === filteredEmail) {
    // allSearch = [...filteredNumber, "e"]
    allSearch.push(filteredNumber);
    console.log("y");
  } else if (filteredNumber !== filteredEmail) {
    allSearch.push(filteredNumber);
    allSearch.push(filteredEmail);
    // allSearch = [...filteredEmail, "f"]
    // allSearch = [...filteredNumber]
    console.log("n");
  }
  // if (filteredNumber !== filteredName){
  //   allSearch.push(filteredName)
  // }
  // allSearch = [...filteredname, ...filteredemail, ...filteredNumber]
  let map = allSearch
    .map((element) => {
      if (element.length > 0) {
        return element;
      }
    })
    .filter((element) => {
      return element !== undefined; // or just return element this checks if element is truthy and return it
    })
    .splice(0, 1)
    .flat();

  console.log(map);
  map.forEach((element) => {
    renderContact(element);
  });
  //   console.log(allSearch)
  //   console.log(filteredName)
  // console.log(filteredEmail)
  // console.log(filteredNumber)
  // filtered.forEach( contact => {
  //   renderContact(contact)
  //   })
  //   console.log(filtered)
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
