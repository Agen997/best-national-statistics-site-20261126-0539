// Indonesia in Numbers — entry point: builds the nav, renders the current
// hash route, and re-renders on every hash change. No network requests.
import { render, navHtml } from "./views.js";

document.getElementById("mainnav").innerHTML = navHtml();
render();
window.addEventListener("hashchange", render);
