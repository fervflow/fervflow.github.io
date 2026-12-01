---
translationKey: warehouse-api
locale: es
slug: warehouse-api
title: API de inventario
summary: Servicio de inventario para un distribuidor pequeño — escanear, contar y conciliar stock entre dos almacenes.
year: 2025
status: shipped
stack: [Node.js, Fastify, PostgreSQL, Docker]
links: {}
order: 2
---

**Caso de estudio de ejemplo.** Un reemplazo de proyecto backend para poder
evaluar el diseño con contenido realista.

## El problema

Los conteos de stock vivían en tres hojas de cálculo. Dos personas podían editar
la misma fila y nadie sabía qué número era el correcto al final de la semana.

## Qué hice

Construí un servicio HTTP pequeño alrededor de una sola fuente de verdad:
movimientos de stock append-only, un proceso nocturno de conciliación y un
endpoint pensado para escanear desde un teléfono con mala conexión.

## Resultado

Un número por SKU, con trazabilidad. La conciliación corre en menos de dos
segundos para ~40k movimientos y las exportaciones a hojas de cálculo
desaparecieron.

## Notas

Reemplaza con números reales y una captura del panel.
