// The hosted MCP server is declared statically in openclaw.plugin.json.
// OpenClaw requires a native code-plugin package to declare an entrypoint, so this entry registers nothing.
export default {
  id: "tunesizzle",
  name: "TuneSizzle",
  description: "Search public songs, read lyrics and style tags, browse your library, check generation jobs, and produce AI songs and music videos via OAuth MCP.",
  register() {},
};
