const themes = [

  {
    title:"Nature Theme",
    description:"Enjoy the beauty of nature with green landscapes and peaceful vibes.",
    color:"linear-gradient(to right,#56ab2f,#a8e063)"
  },

  {
    title:"Ocean Theme",
    description:"Feel the cool ocean breeze and relaxing blue water atmosphere.",
    color:"linear-gradient(to right,#2193b0,#6dd5ed)"
  },

  {
    title:"Sunset Theme",
    description:"Warm sunset colors that create a calm and cozy feeling.",
    color:"linear-gradient(to right,#ee0979,#ff6a00)"
  },

  {
    title:"Galaxy Theme",
    description:"Explore the mysterious universe filled with stars and galaxies.",
    color:"linear-gradient(to right,#41295a,#2F0743)"
  },

  {
    title:"Dark Theme",
    description:"Modern dark mode design with elegant appearance.",
    color:"linear-gradient(to right,#232526,#414345)"
  }

];

function generateCard(){

  const randomTheme =
  themes[Math.floor(Math.random() * themes.length)];

  const card = document.createElement("div");

  card.classList.add("card");

  card.style.background = randomTheme.color;

  card.innerHTML = `
    <h2>${randomTheme.title}</h2>
    <p>${randomTheme.description}</p>
  `;

  document.getElementById("cardContainer").appendChild(card);
}