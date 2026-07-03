# Connectors Package

**Purpose:** External data import layer for VEDA. Every connector behaves identically through a common interface.

**Owner:** Backend Team

**Dependencies:** packages/shared, packages/memory

## Public Interfaces

- Connector interface definition
- Import pipeline
- Data transformation
- Source authentication

## Design Rules

- All connectors implement the same interface
- No connector-specific logic in core
- Pluggable architecture

## Future Roadmap

- File system connector
- Browser bookmark connector
- Email connector
- Social media connectors
- Custom connector SDK