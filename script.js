import { languages } from "./languages";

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
}

languages.forEach(language => {
    
})
