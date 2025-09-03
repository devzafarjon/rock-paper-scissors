import { elAi, elStatus } from "./html-elements.js"
import { switchZone } from "./switch-zone.js"

export function refreshGame() {
  switchZone(false)
  elAi.src = "https://rock-paper-scissors-selfmade.netlify.app/img/oval.svg"
  elStatus.innerText = ""
}
