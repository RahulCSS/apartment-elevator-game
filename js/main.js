
// Function to load HTML content into a specified element
function loadHTML(url, targetElementId) {
  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error(`Failed to load ${url}`);
      return response.text();
    })
    .then(html => {
      document.getElementById(targetElementId).innerHTML = html;
    })
    .catch(error => console.error(error));
}

// Load building and controls HTML on DOMContentLoaded when the page is ready
document.addEventListener("DOMContentLoaded", () => {
  loadHTML("building.html", "building-placeholder");
  loadHTML("controls.html", "controls-placeholder");
});