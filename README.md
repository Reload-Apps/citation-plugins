# Citation

[Website](https://citation.co/) · [Setup](https://citation.co/docs/mcp) · [Support](https://citation.co/contact) · [Privacy](https://citation.co/privacy)

The Citation plugin connects compatible AI assistants to research saved in a Citation workspace. It includes four skills for drafting, research, reference formatting and citation review, and the remote MCP connection at `https://citation.co/mcp`.

## Connect

Install the plugin through your client, sign in to Citation, choose your workspace and review the requested permissions. OAuth authorization code with PKCE is supported. Every user authorizes their own workspace. No shared API key, reviewer credential or customer data is included.

## Capabilities

Find and read saved documents and sources. Create or revise drafts after a user request. Add and update source metadata, format references with CSL, inspect citation metadata, and export TXT, BibTeX or RIS. Permissions distinguish document reading and writing, source reading and writing, and exports. Users can revoke access in Citation MCP settings.

Citation checks inspect saved metadata and citation links. They do not perform plagiarism scanning or comprehensive factual verification. The MCP tools do not delete, invite, share, publish, send messages, execute payments or run arbitrary code. Write tools use idempotency keys and document version checks.

## Choose a Citation MCP server

All three servers use Streamable HTTP. To use the public documentation server or the document search server, add its URL directly to a compatible client. Installing the plugin only configures the workspace server.

| Registry entry | Remote URL | Access | Manifest |
| --- | --- | --- | --- |
| [citation](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Reload-Apps%2Fcitation/versions/latest) | `https://citation.co/mcp` | Sign in and authorize one workspace. Read, write and export permissions are separate. The plugin connects here. | [server.json](./server.json) |
| [citation-read](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Reload-Apps%2Fcitation-read/versions/latest) | `https://citation.co/mcp/read` | Authorize document and source reading separately for this endpoint. Only search and fetch are available. | [server-read.json](./server-read.json) |
| [citation-docs](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Reload-Apps%2Fcitation-docs/versions/latest) | `https://citation.co/mcp/docs` | Search and read published guides without a token or account. This server has no access to your workspace. | [server-docs.json](./server-docs.json) |

See the [Citation MCP guide](https://citation.co/docs/mcp) for permissions and setup. On the documentation server, call `search_citation_guides` with `{"query":"APA"}`, then pass a returned slug to `get_citation_guide`. The [Citation generator](https://citation.co/) and [style guides](https://citation.co/docs/citation-styles) cover reference formatting.

## Try the Citation API without a key

The [API sandbox](https://citation.co/docs/sandbox) serves fixed sample records. Omit credentials and personal data. This request uses no credits.

```bash
curl "https://citation.co/sandbox/v1/documents?limit=1"
```

The first item is `Example notes`. Use `next_cursor` as the `after` parameter to read the next page. See the [sandbox OpenAPI document](https://citation.co/sandbox/openapi.json) for both sample operations.

For saved work, follow the [Citation API guide](https://citation.co/docs/api) to use a scoped workspace key, or the [Citation CLI guide](https://citation.co/docs/cli) to use a workspace token through MCP. The [API deprecation policy](https://citation.co/docs/deprecation) covers compatibility and migration.

## Included files

The Cursor manifest is `.cursor-plugin/plugin.json`. The Claude ecosystem manifest is `.claude-plugin/plugin.json`, which is also accepted by Grok Build. Both use the same `skills/` content. Cursor uses `mcp.json`; the Claude manifest declares its MCP endpoint directly. No hooks, executables, package installers or telemetry are bundled.

## Network and credentials

The plugin configures only `https://citation.co/mcp`. Authentication discovery and consent use Citation HTTPS endpoints. Source URLs are saved metadata, not arbitrary fetch instructions. Credentials belong to the user and are kept by the client; never place them in a shared configuration file.

## License

The plugin configuration and skill content are provided under the MIT License. Citation service access remains governed by the [Citation Terms](https://citation.co/terms). The license does not grant rights to Citation trademarks or the hosted service implementation. Citation brand artwork is supplied only to identify the official integration.
