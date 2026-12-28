# OpenCode

Run OpenCode **1.14.19+** or **OpenCode 2.0.18+** in T3 Code. Install and authenticate OpenCode on the server machine, then enable it in **Settings → Providers** (see [provider setup](./install.md#providers)).

## OpenCode 1.x vs. 2.x

T3 Code detects your installed version automatically. OpenCode 1.x has **Limited support**.

- OpenCode 2 ships as a separate package (`@opencode/cli`, e.g. `npm install -g @opencode/cli`). T3 Code's update button upgrades your installed package without switching 1.x to 2.x.
- When you steer an active turn in OpenCode 2, T3 asks OpenCode to move blocking shell commands and eligible Code Mode scripts to the background. OpenCode can then read your message while the work continues. Queuing a message leaves the work in the foreground.
- Do not run 1.x and 2.x side by side on the same machine—OpenCode 2 converts the shared database on first run. Existing 1.x threads continue on 2.x.

## Local or external server

- **Managed local server** (default): Leave **Server URL** empty. Uses your configured password, `OPENCODE_SERVER_PASSWORD`, or a generated password.
- **External server**: Set **Server URL** and password in provider settings (does not forward local `OPENCODE_SERVER_PASSWORD`).
- **Updating a local service**: When **Server URL** points to a local OpenCode background service (using its exact host/port—`127.0.0.1` for `0.0.0.0`, `[::1]` for `[::]`, not `localhost`), T3 Code upgrades the CLI and restarts the service (interrupting active turns; configure service env vars with `opencode service set env <name> <value>`). Other external servers must be restarted manually.

## Ollama and oMLX

Use OpenCode **2.0.28 or later** for coding threads backed by a local inference server. In **Settings → Providers**, add an OpenCode instance and give it a name such as Ollama or oMLX. Leave **Server URL** empty and fill in these settings:

- **Local model API URL** — typically `http://127.0.0.1:11434/v1` for Ollama or `http://127.0.0.1:8000/v1` for oMLX. The address is relative to the machine running the T3 environment.
- **Local model ID** — the exact ID reported by the endpoint’s `/models` response. Choose a model that supports tool calls.
- **Local model API key** — add a key if the inference server requires authentication.

Save, refresh the provider, then choose your local model in the thread model picker. To use both Ollama and oMLX, add one OpenCode instance per endpoint.

For Inkling 2 Mini, the thread composer offers Low, Medium, High, and Extra High effort when the model ID contains `Inkling-2-Mini`. The inference server must support numeric `reasoning_effort` on its chat completions API.

### Reasoning variants for other models

Set `OPENCODE_CONFIG_CONTENT` in the T3 provider instance's environment to JSON like this, replacing `your-model-id` with the exact **Local model ID**. Each variant's `body` uses the request fields and values supported by your inference server.

```json
{
  "providers": {
    "t3-local": {
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": { "baseURL": "http://127.0.0.1:8000/v1" },
      "models": {
        "your-model-id": {
          "capabilities": { "tools": true },
          "variants": [
            { "id": "low", "body": { "reasoning_effort": "low" } },
            { "id": "high", "body": { "reasoning_effort": "high" } }
          ]
        }
      }
    }
  }
}
```

In T3, **Local model API URL** supplies the endpoint. An explicit `variants` array takes precedence over the Inkling preset, including an empty array to hide the Reasoning menu. The same JSON also works in standalone OpenCode 2's `opencode.json`. There, set `settings.baseURL` to your inference server and select `t3-local/your-model-id#high` to use the high variant.

## Compaction, approvals, and catalog refresh

- **Compaction**: Send `/compact` manually, or configure `compaction` (`auto`, `buffer`, `keep.tokens`) in `opencode.json` on OpenCode 2.
- **Background compaction**: Turn on **Settings → Labs → Background compaction** to prepare a summary before the context fills up. Preparing a summary uses tokens even if you never need it.
  - On OpenCode 1.x, T3 Code prepares the summary in a copy of the session.
  - On OpenCode 2.3.1+, OpenCode prepares the summary itself. The switch takes effect the next time T3 Code starts the OpenCode server. It leaves running sessions alone and respects `compaction.background: false` and `compaction.auto: false`. If you set **Server URL**, configure background compaction on that server instead.
    - If T3 Code can't parse `OPENCODE_CONFIG_CONTENT`, for example because it contains an unquoted `{env:CONFIG}` substitution, it passes the value to OpenCode unchanged. Background compaction can stay on even with Labs off. To disable it, set `compaction.background` to `false` in OpenCode's configuration.
  - On OpenCode 2.1.4 through 2.3.0, only OpenCode's experimental `background_compaction` flag controls this feature. Earlier 2.x versions lack it. Upgrade to 2.3.1 or later to use the Labs switch.
- **Approvals**: Follows [permission modes](./permission-modes.md); **Auto** behaves like **Supervised**. Reading `.env` / `.env.local` asks for approval in restricted modes (`.env.example` is allowed). **Allow for workspace** applies across all OpenCode sessions sharing that workspace—use **Allow once** on shared servers.
- **Refreshing provider status**: After upgrading OpenCode outside T3 Code or changing credentials or config, select **Refresh provider status** (web/desktop) or **Refresh providers** (mobile). This lets T3 Code detect the new version and settings. Local helper caches clear after 30 seconds of inactivity. External servers may need a restart. Project-specific models in `opencode.json` load when opening that project's model picker.
