# Packages

**Purpose:** Contains all shared domain packages for VEDA.

**Owner:** Architecture Team

**Dependencies:** None

## Structure

| Package | Purpose |
|---------|---------|
| `shared/` | Types, constants, utilities, validation |
| `core/` | Orchestration and coordination |
| `memory/` | Storage layer (SQLite) |
| `ai/` | AI reasoning (future) |
| `vision/` | Visualization utilities |
| `forge/` | Document generation (future) |
| `connectors/` | Data import (future) |

## Design Rules

- No circular dependencies between packages
- Every package independently testable
- Communication only through defined interfaces