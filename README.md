# VEDA

> A portable Personal Intelligence Operating System that transforms a user's digital life into structured knowledge through local AI.

**Version:** 0.1.0 (Phase 1 - Foundation)

[![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB.svg)](https://react.dev/)

---

## Overview

VEDA is an **offline-first AI platform** that enables users to:

- Import personal information from various sources
- Organize information into structured knowledge
- Build semantic memory and relationship graphs
- Answer questions using local AI
- Generate documents, reports, and visualizations
- Maintain full ownership of data, AI, and storage

### Core Principles

| Principle | Description |
|-----------|-------------|
| **Offline First** | Internet is optional. Local execution is mandatory. |
| **Portable** | Entire application runs from one directory. No hidden global state. |
| **Modular** | Every subsystem is replaceable. Communication through defined interfaces. |
| **Transparent** | Users can inspect data, logs, configuration, and AI decisions. |
| **Secure** | Never expose user data. Never transmit without explicit request. |
| **Documented** | Every module documented before implementation. |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        VISION (UI)                          │
│                    React + TypeScript                        │
├─────────────────────────────────────────────────────────────┤
│                         CORE                                │
│                    Orchestration Layer                       │
├──────────┬──────────┬──────────┬──────────┬─────────────────┤
│  MEMORY  │    AI    │  FORGE   │CONNECTORS│     SHARED      │
│ Storage  │Reasoning │Document  │ Import   │ Types, Utils,   │
│ SQLite   │  (LLM)   │Generation│  Layer   │  Validation     │
└──────────┴──────────┴──────────┴──────────┴─────────────────┘
```

### Domain Breakdown

| Domain | Responsibility | Technology |
|--------|---------------|------------|
| **core/** | Orchestration, coordination | TypeScript |
| **memory/** | Storage (vector, graph, timeline) | SQLite |
| **ai/** | Reasoning, LLM integration | TypeScript |
| **vision/** | User interface | React |
| **forge/** | Document generation | TypeScript |
| **connectors/** | External data import | TypeScript |
| **shared/** | Types, constants, utilities | TypeScript |

---

## Repository Structure

```
VEDA/
├── docs/              # Architecture, design, API documentation
├── frontend/          # React + Vite application
├── backend/           # Node.js + TypeScript server
├── packages/          # Shared domain packages
│   ├── shared/        # Types, constants, utilities
│   ├── core/          # Orchestration
│   ├── memory/        # Storage layer
│   ├── ai/            # AI reasoning
│   ├── vision/        # Visualization
│   ├── forge/         # Document generation
│   └── connectors/    # Data import
├── tests/             # Unit, integration, performance
├── scripts/           # Build and utility scripts
├── assets/            # Static assets
├── config/            # Configuration files
├── logs/              # Application logs
├── storage/           # User data storage
├── temp/              # Temporary files
├── models/            # AI model files
└── examples/          # Usage examples
```

---

## Installation

> **Note:** Installation instructions will be provided in a future phase.

### Prerequisites

- Node.js >= 20.x
- npm >= 10.x
- TypeScript >= 5.x

### Quick Start

```bash
# Clone the repository
git clone https://github.com/your-org/VEDA.git
cd VEDA

# Install dependencies
npm install

# Build all packages
npm run build

# Start development
npm run dev
```

---

## Development Setup

> **Note:** Development setup instructions will be expanded in a future phase.

```bash
# Install dependencies
npm install

# Run linting
npm run lint

# Run tests
npm test

# Build for production
npm run build
```

---

## Documentation

- [Architecture](docs/architecture/README.md)
- [Design Decisions](docs/decisions/README.md)
- [API Reference](docs/api/README.md)
- [Requirements](docs/requirements/README.md)

---

## Roadmap

| Phase | Focus | Status |
|-------|-------|--------|
| **1a** | Repository foundation, build system | ✅ Complete |
| **1b** | Core orchestration, memory layer | ⏳ In Progress |
| **2** | Vector database, graph database | 🔜 Planned |
| **3** | Connectors, data import | 🔜 Planned |
| **4** | AI integration, LLM | 🔜 Planned |
| **5** | UI, visualization, document generation | 🔜 Planned |

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

---

## Security

For security concerns, see [SECURITY.md](SECURITY.md).