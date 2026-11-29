let page = 1;
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const pageLabel = document.getElementById("page-label");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");


async function loadPage() {
    try {
        const url =`https://rickandmortyapi.com/api/character?page=${page}`;
        // Clears response and adds loading text while it reaches out to the server.
        results.textContent = "";
        statusText.textContent = "Loading...";
        
        const response = await fetch(url);
        
        // Changes text to state when something goes wrong and throws the appropriate code.
        if (!response.ok) {
            statusText.textContent = `Something went wrong (status ${response.status}). Try again.`;
            return;
        }

        const data = await response.json();
        console.log(data);

        const totalPages = Math.ceil(data.info.count / 20);
        pageLabel.textContent = `Page ${page} of ${totalPages}`;
        prevButton.disabled = page === 1;
        nextButton.disabled = page === totalPages;

        statusText.textContent = "";

        showCards(data.results);

    } catch (error) { 
        console.log(error);
        statusText.textContent = "Sorry, something went terribly wrong this time. Check your internet connection."
        }
};

function nextPage() {
    page = page + 1;
    loadPage();
};

nextButton.addEventListener("click", nextPage);

function prevPage() {
    page = page - 1;
    loadPage();
};

prevButton.addEventListener("click", prevPage);

function showCards(characters) {
    characters.forEach(function (character) {
        const column = document.createElement("div");
        column.className ="col-6 col-md-4 col-lg-3";
        
        const card = document.createElement("div");
        card.className = ("card h-100 p-2");
        
        const picture = document.createElement("img");
        picture.src = character.image;
        picture.alt = character.name;
        picture.className = "img-fluid rounded mb-2";
        card.appendChild(picture)
        
        const name = document.createElement("h3");
        name.className = "h6";
        name.textContent = character.name;
        card.appendChild(name);

        const info = document.createElement("p");
        info.className = "small mb-0";
        info.textContent = `${character.species} · ${character.status}`;
        card.appendChild(info);


        if (character.status === "Dead") {
            card.classList.add("dead");
        }

        column.appendChild(card);
        results.appendChild(column);
    });
};

loadPage();