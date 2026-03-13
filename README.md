# GlobalCare AI - Medical Tourism Assistant

GlobalCare AI is a Node.js + Express backend for an intelligent medical tourism assistant.
It provides an AI chat experience for international patients, supports RAG-based responses from hospital/doctor knowledge, and includes real-time socket events for human takeover workflows.

## Features

- AI medical tourism chat via OpenAI (`gpt-4o-mini`)
- Policy-driven assistant behavior (GlobalCare rules)
- Treatment detection with required output prefix:
  - `TREATMENT_DETECTED: <treatment name>`
- Human support escalation for sensitive/coordination scenarios:
  - `HUMAN_SUPPORT_REQUIRED`
- RAG pipeline using embeddings + MongoDB vector search
- Structured ingestion from Hospitals, Doctors, and Knowledge collections
- Web chat UI with EJS
- Socket.IO room support for live human handoff and messaging

## Tech Stack

- Runtime: Node.js (ES Modules)
- Framework: Express 5
- Database: MongoDB + Mongoose
- AI: OpenAI API
- View engine: EJS
- Real-time: Socket.IO

## Project Structure

```text
.
├── server.js
├── src
│   ├── app.js
│   ├── config
│   │   ├── db.js
│   │   └── openai.js
│   ├── models
│   │   ├── aiDocument.model.js
│   │   ├── chat.model.js
│   │   └── message.model.js
│   ├── modules
│   │   ├── chat
│   │   │   ├── chat.controller.js
│   │   │   ├── chat.routes.js
│   │   │   ├── domain.guard.js
│   │   │   ├── embedding.service.js
│   │   │   ├── ingest.service.js
│   │   │   ├── policy.js
│   │   │   ├── prompt.builder.js
│   │   │   ├── rag.service.js
│   │   │   └── vector.service.js
│   │   ├── doctors
│   │   ├── hospitals
│   │   ├── knowledge
│   │   ├── query
│   │   └── recommendation
│   ├── scripts
│   │   └── ingest.js
│   ├── sockets
│   │   └── chat.socket.js
│   └── views
│       └── chat.ejs
└── package.json
```

## Prerequisites

- Node.js 18+
- MongoDB Atlas (recommended, required for `$vectorSearch`)
- OpenAI API key

## Environment Variables

Create a `.env` file in the project root with:

```env
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
PORT=5000
```

Notes:
- `PORT` is optional (defaults to `5000`).
- MongoDB must have vector search enabled and an index named `vector_index` for `AiDocument.embedding`.

## Installation

```bash
npm install
```

## Running the Project

Start API + socket server:

```bash
npm start
```

Server runs at:

- `http://localhost:5000`

Main routes:

- `GET /` -> redirects to chat page
- `GET /chat` -> chat UI
- `POST /api/chat` -> AI response (streamed)
- `GET /api/health` -> health check

## Ingestion Workflow (RAG)

The assistant searches `AiDocument` vectors for hospital/doctor context.
Before production use, ingest data from Mongo collections.

Run ingestion:

```bash
npm run ingest
```

This script:

- Embeds Hospitals into `AiDocument` as type `hospital`
- Embeds Doctors into `AiDocument` as type `doctor`
- Embeds active Knowledge docs

## GlobalCare AI Behavior Rules

Implemented in `src/modules/chat/policy.js` and enforced through chat pipeline.

Core behavior:

1. Reply in the same language as the user.
2. For treatment queries, include:
   - brief explanation
   - possible hospitals
   - doctor recommendations (if available)
3. For travel/medical tourism queries, include:
   - treatment process
   - travel support
   - hospital consultation guidance
4. For complex/sensitive/human-coordination requests (booking surgery, visa assistance, appointments, cost negotiation, emergency):
   - respond with `HUMAN_SUPPORT_REQUIRED`
   - add a brief coordinator-assistance line
5. If treatment is detected in user request, prepend:
   - `TREATMENT_DETECTED: <treatment name>`

Tracked treatment keywords include:

- heart surgery
- kidney transplant
- cancer treatment
- IVF
- dental implants
- hair transplant
- spine surgery
- knee replacement

## API Usage Example

Request:

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"I need knee replacement in India"}'
```

Response is streamed plain text and may begin with:

```text
TREATMENT_DETECTED: knee replacement
```

If escalation is needed:

```text
HUMAN_SUPPORT_REQUIRED
A medical coordinator will assist you.
```

## Socket.IO Events

Socket logic is in `src/sockets/chat.socket.js`.

Main events:

- `joinRoom` (client -> server)
- `requestHuman` (client -> server)
- `adminTakeover` (admin -> server)
- `sendMessage` (client/admin -> server)
- `receiveMessage` (server -> room)
- `chatEnded` (server -> room)
- `roomsUpdate` (server -> admin clients)
- `newHumanRequest` (server -> admin clients)
- `roomActivity` (server -> admin clients)

## Data Models Overview

- `Hospital`: hospital profile, location, specialties, patient services, contact
- `Doctor`: doctor specialization, experience, languages, linked hospital
- `Knowledge`: travel/visa/treatment guide documents
- `AiDocument`: normalized vectorized content for semantic search
- `Chat`: stores user prompt + AI reply history
- `Message`: stores room-based human/AI/user messages

## Troubleshooting

- `MONGO_URI not found in .env file`
  - Add `MONGO_URI` to root `.env`.
- Vector search returns nothing or errors
  - Ensure Atlas Search vector index exists as `vector_index` on `AiDocument.embedding`.
- OpenAI auth error
  - Verify `OPENAI_API_KEY` value and billing/quota.

## Scripts

- `npm start` -> start server
- `npm run ingest` -> run embeddings ingestion

## Current Limitations

- No automated test suite configured yet (`npm test` is placeholder).
- AI output quality depends on seeded hospital/doctor/knowledge data.

## License

ISC
