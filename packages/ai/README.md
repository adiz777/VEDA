# AI Package

**Purpose:** AI reasoning layer for VEDA. Handles LLM integration, prompt management, and inference. Never stores data directly - only queries memory.

**Owner:** AI Team

**Dependencies:** packages/shared, packages/memory

## Public Interfaces

- LLM provider abstraction
- Prompt management
- Inference pipeline
- Model loading and management

## Design Rules

- No direct storage of data
- All data access through memory package
- Provider-agnostic design

## Future Roadmap

- Local LLM integration (llama.cpp, etc.)
- RAG pipeline
- Prompt templating
- Model fine-tuning support