# TuneSizzle Power

Official remote MCP server for TuneSizzle. Turn text prompts into AI-produced songs and complete music videos, search the public song catalog, read lyrics and style tags, manage your track library, check jobs, and retrieve release packages.

## Authentication

Uses native Streamable HTTP (`https://tunesizzle.com/mcp`) with OAuth 2.1 (RFC 9728 + RFC 8414 + DCR + PKCE `S256`). Sign in when Kiro prompts for OAuth authorization.

## Tools

- `search_public_songs` (Read-only): Search the published TuneSizzle song catalog with IDs and style tags.
- `get_song` (Read-only): Retrieve full lyrics, prompt, style tags, and metadata for a song ID.
- `list_my_songs` (Read-only): Browse tracks and release packages in your authenticated TuneSizzle library.
- `generate_song` (Write (confirm)): Create an AI-produced song from a text prompt and style tags (uses generation credits).
- `generate_music_video` (Write (confirm)): Produce a complete music video for a song (uses generation credits).

## Safety & Support

- Always prefer read-only inspection tools before proposing writes or credit-consuming operations.
- Privacy Policy: https://tunesizzle.com/privacy
- Terms of Service: https://tunesizzle.com/terms
- Support: `mcp@peacekeeper.com`
