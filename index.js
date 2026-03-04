let search = document.getElementById('searchInput');
let content = document.getElementById('searchResults');
let load = document.getElementById('spinner');

function create(x) {
    let {
        title,
        link,
        description
    } = x;
    let div = document.createElement("div");
    content.appendChild(div);
    let h1 = document.createElement("a");
    h1.textContent = title;
    h1.href = link;
    h1.classList.add("result-title");
    div.appendChild(h1);
    let br = document.createElement("br");
    div.appendChild(br);
    let h2 = document.createElement("a");
    h2.textContent = link;
    h2.href = link;
    h2.classList.add("result-url");
    div.appendChild(h2);
    let p = document.createElement("p");
    p.textContent = description;
    p.classList.add("link-description");
    div.appendChild(p);
}

function createData(searchResult) {
    content.textContent = "";
    load.classList.toggle("d-none");
    for (let i of searchResult) {
        load.classList.toggle("d-none");
        create(i);
    }
}

function fun(event) {
    if (event.key === "Enter") {
        let x = search.value;
        load.classList.toggle("d-none");
        let url = "https://apis.ccbp.in/wiki-search?search=" + x;
        let object = {
            method: "GET"
        }
        fetch(url, object)
            .then(function(respond) {
                return respond.json();
            }).then(function(data) {
                let {
                    search_results
                } = data;
                createData(search_results);
            });
    }
}

search.addEventListener("keydown", fun);