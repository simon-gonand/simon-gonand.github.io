---
title: "Pathfinding A* on 8-bit hardware"
date: 2021-12-08
studio: "School study project"
role: "Programmer"
year: "2021"
engines: ["C", "Assembly"]
platforms: ["ColecoVision"]
links:
  - name: "Github"
    url: "https://github.com/simon-gonand/A-star-pathfinding-on-8-bit-hardware"
screenshots:
  - "/img/pathfinding-8-bit/Visual.png"
  - "/img/pathfinding-8-bit/NodeDataManagement.png"
---

A year-long study of old 8-bit technologies, including an A* pathfinding algorithm written in C for the ColecoVision (Z80 processor), running within only 1 kB of RAM.

- Map divided into a grid of nodes, each node's attributes packed into **2 bytes**
- Arrays replaced by individual bits, handled with **bit shifting**
- Performance tests against an Assembly version of the algorithm
