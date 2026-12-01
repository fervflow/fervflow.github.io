---
translationKey: warehouse-api
locale: en
slug: warehouse-api
title: Warehouse API
summary: Inventory service for a small distributor — scan, count, and reconcile stock across two warehouses.
year: 2025
status: shipped
stack: [Node.js, Fastify, PostgreSQL, Docker]
links: {}
order: 2
---

**Placeholder case study.** A stand-in for a backend project so the layout can be
judged with realistic content.

## The problem

Stock counts lived in three spreadsheets. Two people could edit the same row, and
nobody could tell which number was true by the end of the week.

## What I did

Built a small HTTP service around a single source of truth: append-only stock
movements, a nightly reconciliation job, and a scanner-friendly endpoint that
works on a phone with a bad connection.

## Outcome

One number per SKU, with an audit trail. The reconciliation job now runs in under
two seconds for ~40k movements, and the spreadsheet exports are gone.

## Notes

Replace with real numbers and a screenshot of the dashboard.
