---
title: "Pathing Tools"
date: 2022-01-25T10:00:00
image: "/img/pathing-tools/cover.png"
studio: "Rubika (school project)"
role: "Tools Programmer"
year: "2022"
engines: ["Unity", "C#"]
platforms: ["PC"]
links:
  - name: "Github"
    url: "https://github.com/simon-gonand/Infernal-ExpeditionFinal"
screenshots:
  - "/img/pathing-tools/shot-1.png"
  - "/img/pathing-tools/shot-2.png"
  - "/img/pathing-tools/shot-3.png"
---

A Unity editor tool made for *Plunder's Call* so designers could quickly make the boat follow predefined paths. Built to be reusable with any object and in other Unity projects.

- **Bézier curves** for smooth, realistic path following, with the object's rotation
- Uses the **Unity NavMesh** to compute a first path, so fewer waypoints are needed to avoid obstacles
- Links between waypoints can carry data (speed, camera offset, camera zoom-out)
- Waypoints can trigger **events** with user-defined callbacks
- Learned: editor tool development and the maths of following a Bézier curve in 3D
