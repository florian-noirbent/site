---
title: "Beltwork"
description: "Run a trading station in the asteroid belt. Send out mining rigs, turn ore into parts and sell them to Mars and the Moon, a few minutes at a time, while the station works on without you."
cardImage: /images/games/beltwork/cover.webp
date: 2026-02-13
status: unreleased
platforms:
  - Web
engine: React + Fastify (TypeScript)
genre: Economy and automation, persistent online
releaseNote: Playable from the source code today. The public server is not open yet.
links:
  source: https://github.com/florian-noirbent/beltwork
---

## Your station in the belt

Beltwork is an online trading and crafting game that runs in the browser, on a computer or a phone. You start with a small outpost and a few buildings. You send rigs to nearby asteroids, refine what they bring home, and decide what to do with it: build up your station, sell at a trading hub, or fill a contract.

Everything takes real time. A mining trip lasts about a quarter of an hour, and a freighter needs about twenty minutes to reach a hub. You plan for five to fifteen minutes, close the tab, and come back to a summary of what happened while you were away.

It takes the persistent world of OGame and leaves out the war. There is no combat, and nothing you own is ever destroyed.

<figure>
  <img src="/images/games/beltwork/station-desktop.webp" width="2000" height="975" loading="lazy" alt="The station on a computer: an isometric platform with its buildings, the list of first objectives on the left and the storage panel on the right" />
  <figcaption class="mt-2 text-sm text-slate-600 dark:text-slate-400">A young station, with the storage panel open and the first objectives on the left.</figcaption>
</figure>

## How it plays

1. **Scan and mine.** Every asteroid has its own mix of water, metals, conductors and carbon. Scan one, then send a rig.
2. **Refine and assemble.** The refinery turns ore into components such as metal plates and wire spools. The assembler turns those into rig kits and station parts.
3. **Keep the station in balance.** Buildings need power, give off heat and share one storage. A factory short of power or cooling slows down and tells you why. It never breaks.
4. **Trade.** Mars and the Moon each run a hub. Prices follow the hub's stock, so a big sale lowers the price for the next freighter.
5. **Meet the Aldrin Cycler.** Once a week a giant cargo ship crosses the belt. Stations deliver to the same contracts, and each contract has its own leaderboard.

<div class="mx-auto grid max-w-2xl grid-cols-2 gap-4">
  <figure>
    <img src="/images/games/beltwork/map-phone.webp" width="900" height="1951" loading="lazy" alt="The map on a phone: a station inside its scan range, with rigs flying to asteroids, freighters flying to a hub and another meeting the Aldrin Cycler" />
    <figcaption class="mt-2 text-sm text-slate-600 dark:text-slate-400">The map: rigs in blue, freighters in purple, and a delivery on its way to the Cycler in orange.</figcaption>
  </figure>
  <figure>
    <img src="/images/games/beltwork/market-phone.webp" width="900" height="1951" loading="lazy" alt="The market on a phone: a price list of goods and a seven-day candlestick chart for rig kits" />
    <figcaption class="mt-2 text-sm text-slate-600 dark:text-slate-400">The market: seven days of rig kit prices at a hub.</figcaption>
  </figure>
</div>

## Under the hood

I built Beltwork to learn the modern web stack end to end. It is a TypeScript monorepo with a React client, a Fastify API and a PostgreSQL database.

- **No game loop.** The server works only when a player asks for something or a scheduled event falls due. It then replays what happened to the station since the last update, whether that was ten seconds or a week ago.
- **One set of rules.** The game rules are pure functions, shared by the server, the previews in the browser and a simulation that plays weeks of the economy to test the balance.
- **Money that adds up.** Credits move only through a double-entry ledger, so I can measure where they enter and leave the game.
- **Live updates.** The server pushes changes to the open page with Server-Sent Events.

The source code includes the design document and a record of each major technical decision. The blog post below covers the first month of the project.
