let page = "1";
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
        statusText.textContent = "";

    } catch (error) { 
        console.log(error);
        statusText.textContent = "Sorry, something went terribly wrong this time. Check your internet connection."
        }
}

loadPage();