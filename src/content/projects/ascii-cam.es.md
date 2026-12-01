---
translationKey: ascii-cam
locale: es
slug: ascii-cam
title: ASCII Cam
summary: Juguete de navegador que convierte tu webcam en arte ASCII en vivo, con modo CRT y captura para compartir.
year: 2025
status: wip
stack: [Svelte, Canvas, WebRTC]
links: {}
order: 3
---

**Caso de estudio de ejemplo.** Un experimento de front-end, incluido para ver
cómo se lee un proyecto más liviano en este diseño.

## Qué es

Apuntas una webcam a algo y recibes caracteres, mapeados por luminancia. Cada
cuadro se dibuja en un canvas; las fuentes se eligen para que la grilla de
caracteres quede cuadrada.

## Qué hice

Escribí el pipeline de luminancia a glifo, agregué un modo CRT con líneas de
barrido y desfase cromático, y un botón de captura que exporta un PNG para
publicar.

## Resultado

Corre a 30fps en una laptop y baja a 12fps en teléfonos viejos. Sigue sin
terminar: el selector de paleta está a medias y no hay modo offline.

## Notas

Reemplaza con la motivación real y lo que aprendiste.
