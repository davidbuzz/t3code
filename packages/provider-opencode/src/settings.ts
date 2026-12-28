// Shared with the client settings form; keep schema code browser-safe.
import { TrimmedString } from "@t3tools/contracts/baseSchemas";
import { CustomModelSetting } from "@t3tools/contracts/model";
import {
  makeBinaryPathSetting,
  makeProviderSettingsSchema,
  secretSetting,
} from "@t3tools/contracts/settings";
import { SettingsSecretValue } from "@t3tools/contracts/settingsSecretValue";
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";

export const OpenCodeSettings = makeProviderSettingsSchema(
  {
    enabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
    binaryPath: makeBinaryPathSetting("opencode").pipe(
      Schema.annotateKey({
        title: "Command",
        description: "Program to run, as a name or a full path.",
        providerSettingsForm: {
          placeholder: "opencode",
          clearWhenEmpty: "omit",
        },
      }),
    ),
    serverUrl: TrimmedString.pipe(
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "Server URL",
        description: "Leave empty and T3 Code starts one.",
        providerSettingsForm: {
          placeholder: "http://127.0.0.1:4096",
          clearWhenEmpty: "omit",
        },
      }),
    ),
    serverPassword: SettingsSecretValue.pipe(
      secretSetting,
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "Server password",
        description: "Only if that server asks for one.",
        providerSettingsForm: {
          control: "password",
          placeholder: "Optional",
          clearWhenEmpty: "omit",
        },
      }),
    ),
    localModelUrl: Schema.optional(TrimmedString).pipe(
      Schema.annotateKey({
        title: "Local model API URL",
        description:
          "OpenAI-compatible API URL for Ollama or oMLX. Requires a T3-managed OpenCode 2 server.",
        providerSettingsForm: {
          placeholder: "http://127.0.0.1:11434/v1",
          clearWhenEmpty: "omit",
        },
      }),
    ),
    localModelId: Schema.optional(TrimmedString).pipe(
      Schema.annotateKey({
        title: "Local model ID",
        description:
          "Enter the model ID reported by the local server. Choose a model that supports tool calls.",
        providerSettingsForm: { clearWhenEmpty: "omit" },
      }),
    ),
    localModelApiKey: Schema.optional(SettingsSecretValue).pipe(
      Schema.annotateKey({
        settingsSecret: true,
        settingsSecretReference: true,
        title: "Local model API key",
        description: "Optional bearer token for the local model server.",
        providerSettingsForm: {
          control: "password",
          placeholder: "Optional",
          clearWhenEmpty: "omit",
        },
      }),
    ),
    customModels: Schema.Array(CustomModelSetting).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
  },
  {
    order: [
      "binaryPath",
      "serverUrl",
      "serverPassword",
      "localModelUrl",
      "localModelId",
      "localModelApiKey",
    ],
  },
);
export type OpenCodeSettings = typeof OpenCodeSettings.Type;
