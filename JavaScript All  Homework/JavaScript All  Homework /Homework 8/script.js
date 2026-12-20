async function searchArticles() {
    let key = "";
    let query = document.getElementById("query").value;
    let results = document.getElementById("results");
    if (key === "") {
        results.textContent = "Live search is unavailable without authorized API access.";
        return;
    }
    results.textContent = "Searching...";
    let url = "https://api.nytimes.com/svc/search/v2/articlesearch.json?q=" + encodeURIComponent(query) + "&api-key=" + encodeURIComponent(key);
    try {
        let response = await fetch(url);
        if (!response.ok) { throw new Error("Request failed: " + response.status); }
        let data = await response.json();
        let articles = data.response.docs;
        results.textContent = "";
        for (let i = 0; i < articles.length; i++) {
            let p = document.createElement("p");
            let link = document.createElement("a");
            link.textContent = articles[i].headline.main;
            link.href = articles[i].web_url;
            p.appendChild(link);
            results.appendChild(p);
        }
        if (articles.length === 0) { results.textContent = "No articles found."; }
    } catch (error) {
        results.textContent = error.message;
    }
}
