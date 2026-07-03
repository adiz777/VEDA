# Core Package

**Purpose:** Orchestration and coordination layer for VEDA. No AI logic, no UI, no storage - only coordination.

**Owner:** Architecture Team

**Dependencies:** packages/shared

## Public Interfaces

- Application lifecycle management
- Module registration and discovery
- Event bus for inter-module communication
- Configuration management

## Design Rules

- No direct dependency on AI, memory, or UI packages
- Communication through event bus only
- All state managed through dependency injection

## Future Roadmap

- Plugin system
- Workflow engine
- State machine management