---
title: How to check occupied ports in unix systems ?
date: 2026-12-27
description: TIL the command to check occupied tcp ports in unix based systems!
tags:
  - unix
  - linux
  - tcp
  - networking
---

If you want to check which TCP ports are occupied, this command is quite handy!

\`\`\`

lsof -i -P -n -sTCP:LISTEN
\`\`\`

I've also wrapped this command in a TUI-based CLI tool [portmole](https://github.com/Mr-Sunglasses/portmole) which helps you easily see which ports are in use and kill processes that are using those ports;
