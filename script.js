import { languages } from "./languages.js";
const langSelect = document.getElementById("languageSelect")
const messageBox = document.getElementById("messageBox")
const repoBox = document.getElementById("repoBox")
const mainBox = document.getElementById("mainBox")
const repoName= document.getElementById("repoName")
const repoDisc= document.getElementById("repoDisc")
const repoLang = document.getElementById("repoLang")
const repoStars = document.getElementById("repoStars")
const repoFork = document.getElementById("repoFork")
const repoIssues = document.getElementById("repoIssues")

async function fetchData(language = 'javascript') {
    const randomPage = Math.floor(Math.random() * 1000) + 1;
    const url = `https://api.github.com/search/repositories?q=language:${language}&per_page=1&page=${randomPage}`
    const response = await fetch(url)
    const data = await response.json()
    console.log(data.items[0])
    const name = data.items[0].name
    const description = data.items[0].description
    const forkCount = data.items[0].forks_count
    const starsCount = data.items[0].stargazers_count
    const issueCount = data.items[0].open_issues
    console.log(name,description,forkCount,starsCount,issueCount)
    messageBox.innerHTML = ""
    // repoName.innerHTML = name
    // repoDisc.innerHTML = description
    // repoLang.innerHTML = langSelect.value
    // repoStars.innerHTML = starsCount
    // repoFork.innerHTML = forkCount
    // repoIssues.innerHTML = issueCount
    mainBox.innerHTML = `<div id="repoBox">
        <p id="repoName">${name}</p>
        <p id="repoDisc">${description}</p>
        <div id="repoExtra">
          <div id="repoLangBox"><p id="repoLang">${langSelect.value}</p></div>
          <div id="repoStarsBox"><p id="repoStars">${starsCount}</p></div>
          <div id="repoForkBox"><p id="repoFork">${forkCount}</p></div>
          <div id="repoIssuesBox"><p id="repoIssues">${issueCount}</p></div>
        </div>
      </div>`
}

languages.forEach(language => {
    langSelect.innerHTML += `<option>${language.title}</option>`
})
function refresh(){
    console.log(langSelect.value)
    fetchData(langSelect.value.toLowerCase())
    messageBox.innerHTML = "Loading, please wait..."
}
window.refresh = refresh