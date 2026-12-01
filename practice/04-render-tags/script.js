// Task 4: renderTags (Medium)
// Show every project as a card with tags and a link.
//
// - For each project create a div with the class "card" and an h3 with the title.
// - For each tag create a span with the class "tag" and append it to the card. Use a second forEach.
// - Create a link with the text "Open" and the href from url, and append it to the card.
// - Append the cards to #grid.
//
// Expected result:
// Two cards. Each has a title, its tags and a link.

const projects = [
  { title: "Shop", tags: ["HTML", "CSS"], url: "https://example.com/shop" },
  { title: "Weather", tags: ["JavaScript"], url: "https://example.com/weather" },
];
const grid = document.querySelector('#grid')
projects.forEach((p) =>{
  const card = document.createElement('div')
  card.classList.add('card')
  const titel = document.createElement('h3')
  titel.textContent=p.title
  card.append(titel)
  p.tags.forEach((tag) =>{
    t = document.createElement('span')
    t.textContent =tag
    card.append(t)
  })
  const link = document.createElement('a')
   link.href= p.url
 link.textContent="Open"
  card.append(link)
  grid.append(card)

})
// your code
