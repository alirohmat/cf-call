# AGENTS.md

## Core Commands
- Build Android: `./gradlew build`
- Build Android: `./gradlew app:build`
- Run Android: `./gradlew run`
- Run Android: `./gradlew app:run`
- Test Android: `./gradlew test`
- Lint Android: `./gradlew lint`

## Architecture
Multi-component project:
- **Android WebRTC app** (`app/`): Main Android client with camera/permissions
- **Cloudflare Workers** (`bootstrap.js`, `worker.js`): ICE server provisioning
  - Two implementations: older Service Worker format, newer ES modules format
  - Provides `/ice-servers` endpoint for WebRTC configuration

## Key Details
- Android requires CAMERA, RECORD_AUDIO, INTERNET permissions
- WebRTC setup incomplete - missing WebSocket signaling implementation
- CI/CD planned (see `main_plan.md`) but not yet implemented
- Cloudflare Workers use Cloudflare Live WebRTC API for TURN credentials
- Gradle wrapper exists but may be incomplete
