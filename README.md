# n8n-nodes-rapidpro

[![npm](https://img.shields.io/npm/v/n8n-nodes-rapidpro)](https://www.npmjs.com/package/n8n-nodes-rapidpro)
[![npm downloads](https://img.shields.io/npm/dt/n8n-nodes-rapidpro)](https://www.npmjs.com/package/n8n-nodes-rapidpro)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)

An [n8n](https://n8n.io) community node for [RapidPro](https://rapidpro.io) - the open-source messaging platform trusted by UNICEF, WHO, and Ministries of Health worldwide to deliver SMS and WhatsApp communications at scale.

Built for public health programs, NGOs, government agencies, and community health initiatives - especially across Africa and low-resource settings.

---

## Installation

In your n8n instance: **Settings → Community Nodes → Install**
```
n8n-nodes-rapidpro
```

---

## Credentials

| Field | Description |
|---|---|
| Server URL | Your RapidPro URL - `https://rapidpro.io` or self-hosted |
| API Token | Account Settings → API Token |

---

## Resources & Operations

| Resource | Operations |
|---|---|
| **Contact** | Create, Update, Get, Get Many, Delete |
| **Group** | Create, Get Many |
| **Flow** | Get Many, Start (with extra variable injection) |
| **Message** | Send, Get Many |
| **Broadcast** | Create, Get Many |

---

## Works With

`n8n-nodes-openmrs` · `n8n-nodes-dhis2` · Africa's Talking · KoboToolbox · Supabase · Google Sheets

---

## Roadmap

| Version | Feature |
|---|---|
| v1.0.0 | Contacts, Groups, Flows, Messages, Broadcasts |
| v1.2.0 | Trigger node - incoming message, flow completed |
| v1.3.0 | Flow Runs - extract survey responses |

---

MIT © [Monfort Brian N.](https://github.com/monfortbrian)