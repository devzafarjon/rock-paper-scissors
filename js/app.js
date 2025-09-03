import { aiChoose } from "./ai-choose.js"
import { checkWinner } from "./check-winner.js"
import {
  elAi,
  elHands,
  elPlayer,
  elRefreshGame,
  elStatus,
} from "./html-elements.js"
import { mode } from "./mode.js"
import { refreshGame } from "./refresh-game.js"
import { switchZone } from "./switch-zone.js"

elHands.forEach((hand) => {
  hand.addEventListener("click", (e) => {
    const player = e.target.alt
    const playerSrc = e.target.src
    switchZone(true)
    elPlayer.src = playerSrc

    setTimeout(() => {
      const ai = aiChoose(mode)
      elAi.src = `/img/${ai}.svg`
      const winner = checkWinner(ai, player)
      elStatus.innerText = winner === "draw" ? "draw" : winner + " wins"
    }, 1000)
  })
})

elRefreshGame.addEventListener("click", refreshGame)
