const container = document.getElementById("quotes-container");

async function fetchQuotes() {
  try {
    const res = await fetch("https://api.freeapi.app/api/v1/public/quotes");
    const data = await res.json();

    const quotes = data.data.data;

    container.innerHTML = "";

    quotes.forEach(q => {
      const card = document.createElement("div");

      card.className = `
        bg-gray-800 
        p-5 
        rounded-xl 
        shadow-lg 
        hover:scale-105 
        transition 
        duration-300
      `;

      card.innerHTML = `
        <p class="text-sm text-gray-200 mb-4">"${q.content}"</p>
        <p class="text-xs text-gray-400 text-right">— ${q.author}</p>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    container.innerHTML = "<p>Failed to load quotes.</p>";
    console.error(error);
  }
}

fetchQuotes();