import * as Schema from "effect/Schema";
import {
  OrchestrationV2ThreadShellSnapshot,
  OrchestrationV2ThreadProjection,
  OrchestrationV2Command,
  OrchestrationV2DispatchCommandResult,
} from "@t3tools/contracts/orchestrationV2";
import { ProjectSnapshot } from "@t3tools/contracts/project";
import { ServerSettings, ServerSettingsPatch } from "@t3tools/contracts/settings";
export const hostApiSchemas = {
  ProjectSnapshot,
  ThreadShellSnapshot: OrchestrationV2ThreadShellSnapshot,
  ThreadSnapshot: Schema.Struct({
    schemaVersion: Schema.Number,
    snapshotSequence: Schema.Number,
    projection: OrchestrationV2ThreadProjection,
  }),
  OrchestrationCommand: OrchestrationV2Command,
  DispatchResult: OrchestrationV2DispatchCommandResult,
  ServerSettings,
  ServerSettingsPatch,
};
