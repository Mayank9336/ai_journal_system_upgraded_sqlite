
# Architecture

## Scaling to 100k users
- Containerized backend
- Horizontal scaling
- Load balancers
- Queue for LLM calls

## Reduce LLM cost
- Cache analysis results
- Use smaller models
- Analyze only new entries

## Cache repeated analysis
- Text hashing layer
- Redis (recommended)

## Protect sensitive journal data
- HTTPS
- Access control
- Encrypted backups
