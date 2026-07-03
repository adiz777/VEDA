# Memory Package

**Purpose:** Storage layer for VEDA. Manages SQLite database, vector storage, graph relationships, and timeline data.

**Owner:** Backend Team

**Dependencies:** packages/shared

## Public Interfaces

- Database connection management
- CRUD operations for entities
- Query interface
- Migration management

## Design Rules

- No direct dependency on AI or UI packages
- All queries through defined repository interfaces
- Migrations version-controlled

## Future Roadmap

- Vector database integration
- Graph database implementation
- Timeline indexing
- Full-text search