// Prepare Query Selector in DOM
let input = document.querySelector("input");
let button = document.querySelector(".button");
let contentRepository = document.querySelector(".content");

// Check If Input Is  Empty because Without This Validation The Method will Consume  API Request Limit
function handleSearch() {
  if (input.value.trim() != "") myFetch();
  else contentRepository.innerHTML = "<span>No Repository</span>";
}

button.addEventListener("click", handleSearch);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleSearch();
});

function myFetch() {
  fetch(`https://api.github.com/users/${input.value}/repos`)
    .then((response) => {
      if (!response.ok)
        throw new Error(
          response.status === 404 ? "User Not Found" : "Server Error",  // External Error 
        );
      return response.json();
    })
    .then((data) => {
      displayRepos(data);
      input.value = "";
    })
    // If Internet Slow Or GitHub Return Error
    // To Prevent XSS Attacks
    .catch((error) => (contentRepository.textContent = `${error.message}`));
  contentRepository.innerHTML = "<span>Loading...</span>";
}
function displayRepos(repos, username) {

  // Clear Existing Content     
  contentRepository.innerHTML = "";

  // Check If The Returned Array From GitHub API Is Empty
  if (repos.length === 0) {
    contentRepository.innerHTML = "<span>No Public Repositories Found</span>";

    // Stop Function Execution Immediately 
    return;
  }

  // Loop All  Repository  Inside The Array
  repos.forEach((repo) => {
    const box = document.createElement("div");
    box.classList.add("box");

    const titleDiv = document.createElement("div");

    titleDiv.textContent = repo.name;

    const starsDiv = document.createElement("div");

    // To Prevent XSS Attacks 
    starsDiv.textContent = `Stars: ${repo.stargazers_count}`;

    const link = document.createElement("a");
    // Assign The Direct GitHub Repository URL From The API Data
    link.href = repo.html_url;
    link.target = "_blank";
    link.textContent = "Visit";

    box.append(titleDiv, starsDiv, link);
    contentRepository.append(box);
  });
}
