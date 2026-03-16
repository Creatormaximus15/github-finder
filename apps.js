import { getUser, getRepos } from "./services/githubService.js";
import { debounce } from "./utils/debounce.js";

const input = document.getElementById("username-input");
const searchBtn = document.getElementById("search-btn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const profileContainer = document.getElementById("profile-container");
const reposContainer = document.getElementById("repos-container");

const avatar = document.getElementById("avatar");
const name = document.getElementById("user-name");
const bio = document.getElementById("bio");

const followers = document.getElementById("followers");
const following = document.getElementById("following");
const publicRepos = document.getElementById("public-repos");
const toggleBtn = document.getElementById("theme-toggle");
async function searchUser(){

    const username = input.value.trim();
    if(!username) return;

    clearUI();
    showLoading();

    try{

        const user = await getUser(username);
        renderUserProfile(user);

        const repos = await getRepos(username);
        renderRepos(repos);

    }catch(err){

        showError(err.message);

    }finally{

        hideLoading();

    }

}
function renderUserProfile(user){

    avatar.src = user.avatar_url;
    name.textContent = user.name || user.login;
    bio.textContent = user.bio || "No bio";

    followers.textContent = user.followers;
    following.textContent = user.following;
    publicRepos.textContent = user.public_repos;

    profileContainer.innerHTML += `
        <p>
            <a href="${user.html_url}" target="_blank">View GitHub Profile</a>
        </p>
    `;

    profileContainer.classList.remove("hidden");

}

function renderRepos(repos){

    const repoHTML = repos.map(repo => `
        <div class="repo">
            <a href="${repo.html_url}" target="_blank">${repo.name}</a>
            <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
        </div>
    `).join("");

    reposContainer.innerHTML = repoHTML;

    reposContainer.classList.remove("hidden");

}

function showLoading(){
    loading.classList.remove("hidden");
}

function hideLoading(){
    loading.classList.add("hidden");
}

function showError(message){
    error.textContent = message;
    error.classList.remove("hidden");
}

function clearUI(){

    error.classList.add("hidden");
    profileContainer.classList.add("hidden");

    reposContainer.classList.add("hidden");
    reposContainer.innerHTML = "";

}

searchBtn.addEventListener("click", searchUser);
input.addEventListener("input", debounce(searchUser,600));




toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggleBtn.textContent = "☀️ Light Mode";
    }else{
        toggleBtn.textContent = "🌙 Dark Mode";
    }

});

