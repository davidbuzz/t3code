// Generated from T3 service schemas by apps/server/scripts/extensionHostApi.ts.
import type { Json } from "./index.ts";

export type Wire1 =
  | "gray"
  | "red"
  | "orange"
  | "amber"
  | "yellow"
  | "lime"
  | "green"
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "pink"
  | "rose";

export type Wire2 = string | undefined;

export type Wire3 = { readonly kind: "emoji"; readonly emoji: string };

export type Wire4 = { readonly kind: "monogram"; readonly text: string; readonly color: Wire1 };

export type Wire6 =
  | globalThis.ReadonlyArray<{ readonly id: string; readonly value: string | boolean }>
  | { readonly [x: string]: unknown };

export type Wire5 = {
  readonly provider?: string | null | undefined;
  readonly instanceId?: string | null | undefined;
  readonly model: string;
  readonly options?: Wire6 | null | undefined;
};

export type Wire7 = "local" | "worktree";

export type Wire8 = boolean | undefined;

export type Wire10 = string | undefined;

export type Wire9 = {
  readonly id: string;
  readonly name: string;
  readonly command: string;
  readonly icon: "play" | "test" | "lint" | "configure" | "build" | "debug";
  readonly runOnWorktreeCreate: boolean;
  readonly runOnSettle?: Wire8;
  readonly stopOnSettle?: Wire8;
  readonly async?: Wire8;
  readonly previewUrl?: Wire10;
  readonly autoOpenPreview?: Wire8;
};

export type Wire12 = "user" | "agent" | "system";

export type Wire13 = "web" | "mobile" | "mcp" | "provider" | "server";

export type Wire14 = "approval-required" | "auto-accept-edits" | "auto" | "full-access";

export type Wire15 = "default" | "plan";

export type Wire16 = {
  readonly projectId: string;
  readonly repository: string;
  readonly number: number;
  readonly url: string;
};

export type Wire18 = "manual" | "created" | "agent" | "stack" | "stack-dismissed";

export type Wire20 = "open" | "closed" | "merged";

export type Wire21 = number | undefined;

export type Wire19 = {
  readonly state: Wire20;
  readonly title: string;
  readonly headBranch: string;
  readonly baseBranch: string;
  readonly isDraft: boolean;
  readonly updatedAt: string | null;
  readonly syncedAt: string;
  readonly closedAt?: string | null | undefined;
  readonly mergedAt?: string | null | undefined;
  readonly author?:
    | {
        readonly isBot?: Wire8;
        readonly login: string;
        readonly name: string | null;
        readonly avatarUrl: string | null;
      }
    | null
    | undefined;
  readonly additions?: Wire21;
  readonly deletions?: Wire21;
  readonly changedFiles?: Wire21;
  readonly reviewDecision?: "approved" | "changes-requested" | "review-required" | null | undefined;
  readonly checksState?: "passing" | "failing" | "pending" | null | undefined;
  readonly mergeability?: "mergeable" | "conflicting" | "unknown" | undefined;
  readonly rebaseRequired?: Wire8;
};

export type Wire22 = {
  readonly kind: "native";
  readonly id: string;
  readonly number: number;
  readonly url: string;
  readonly base: string;
  readonly layers: globalThis.ReadonlyArray<{
    readonly number: number;
    readonly headBranch: string;
    readonly state: Wire20;
  }>;
};

export type Wire24 = string | undefined;

export type Wire23 =
  | {
      readonly startedAt: string;
      readonly requestedAt?: Wire24;
      readonly headSha: string | null;
      readonly failedChecks: globalThis.ReadonlyArray<string>;
      readonly passed: boolean;
      readonly passedChecks?: globalThis.ReadonlyArray<string> | undefined;
      readonly owedChecks?: globalThis.ReadonlyArray<string> | undefined;
      readonly awaitingApproval?: globalThis.ReadonlyArray<string> | undefined;
      readonly remarksThrough: string;
      readonly remarkIds: globalThis.ReadonlyArray<string>;
      readonly reportedPreMergeFailures?:
        | { readonly remarkId: string; readonly digest: string }
        | undefined;
      readonly conflicting: boolean;
      readonly rebaseRequired?: Wire8;
      readonly mergeQueueRemovalId?: string | null | undefined;
      readonly wakes: number;
      readonly awaitingBaseline?: "all" | "checks" | undefined;
      readonly checksAwaitedSince?: string | null | undefined;
      readonly checksPending?: Wire8;
      readonly checksExpected?: Wire8;
      readonly pushedAt?: Wire24;
      readonly until?: "merged" | undefined;
      readonly stoppedAt?: Wire24;
    }
  | undefined;

export type Wire17 = {
  readonly host: string;
  readonly repository: string;
  readonly number: number;
  readonly url: string;
  readonly repositoryWebUrl?: Wire10;
  readonly source: Wire18;
  readonly reviewTarget?: Wire8;
  readonly linkedAt: string;
  readonly snapshot: Wire19 | null;
  readonly stack: Wire22 | null;
  readonly watch?: Wire23;
  readonly endedWatch?: Wire23;
};

export type Wire26 = "manual" | "agent";

export type Wire25 = {
  readonly tracker: string;
  readonly host: string;
  readonly scope: string;
  readonly key: string;
  readonly projectId: string;
  readonly url: string;
  readonly source: Wire26;
  readonly linkedAt: string;
  readonly displayKey: string;
  readonly title: string;
};

export type Wire27 = {
  readonly parentThreadId: string | null;
  readonly relationshipToParent: "fork" | "subagent" | "peer" | null;
  readonly rootThreadId: string;
  readonly sideChat?: Wire8;
  readonly sideChatContextThreadId?: Wire10;
  readonly workflowStep?: Wire8;
  readonly teamPeer?: boolean;
};

export type Wire28 =
  | { readonly type: "run"; readonly threadId: string; readonly runId: string }
  | { readonly type: "node"; readonly nodeId: string }
  | {
      readonly type: "provider_thread";
      readonly providerThreadId: string;
      readonly providerTurnId?: Wire10;
    }
  | null;

export type Wire29 = "native" | "v1_import" | undefined;

export type Wire31 =
  | "read-only"
  | "approval-required"
  | "auto-accept-edits"
  | "auto"
  | "full-access"
  | undefined;

export type Wire30 =
  | {
      readonly sessionId: string;
      readonly label: string;
      readonly access?: Wire31;
      readonly adopted?: true | undefined;
    }
  | undefined;

export type Wire32 =
  | { readonly environmentId: string; readonly threadId: string; readonly title: string }
  | undefined;

export type Wire33 =
  | {
      readonly environmentId: string;
      readonly runId: string;
      readonly workflow: string;
      readonly step: string;
    }
  | undefined;

export type Wire34 =
  | {
      readonly state: "pending";
      readonly handoffId: string;
      readonly environmentId: string;
      readonly label: string;
      readonly projectId?: Wire10;
      readonly continuationPrompt?: Wire24;
      readonly acceptedAt?: Wire24;
    }
  | {
      readonly state: "departing";
      readonly handoffId: string;
      readonly environmentId: string;
      readonly label: string;
      readonly projectId?: Wire10;
      readonly continuationPrompt?: Wire24;
      readonly confirmingImport?: true;
      readonly sentBundle?: {
        readonly attachmentId: string;
        readonly branch: string | null;
        readonly tip: string;
        readonly snapshot: string;
      };
      readonly sentScratch?: string;
    }
  | {
      readonly state: "departed";
      readonly handoffId: string;
      readonly environmentId: string;
      readonly label: string;
      readonly threadId: string;
    }
  | {
      readonly state: "failed";
      readonly handoffId: string;
      readonly environmentId: string;
      readonly label: string;
      readonly lastError: string;
    }
  | undefined;

export type Wire35 = { readonly environmentId: string; readonly threadId: string } | undefined;

export type Wire36 =
  | "preparing"
  | "queued"
  | "starting"
  | "running"
  | "waiting"
  | "completed"
  | "interrupted"
  | "failed"
  | "cancelled"
  | "rolled_back";

export type Wire37 =
  | "usage_limit"
  | "provider_error"
  | "transport_error"
  | "permission_error"
  | "validation_error"
  | "unknown";

export type Wire39 = "command" | "file-read" | "file-change" | "mcp-elicitation" | "permission";

export type Wire38 = Wire39 | "dynamic_tool_call" | "user_input" | "auth_refresh";

export type Wire40 = "user" | "assistant" | "system";

export type Wire42 = true | undefined;

export type Wire43 = true | undefined;

export type Wire41 =
  | {
      readonly command?: Wire24;
      readonly itemId?: Wire10;
      readonly sourceThreadId?: Wire10;
      readonly taskId: string;
      readonly description?: Wire10;
      readonly parentTaskId?: Wire10;
      readonly nativeItemId?: Wire10;
      readonly runId?: Wire10;
      readonly awaited?: Wire42;
      readonly needsUserAction?: Wire43;
      readonly needsUserActionAt?: Wire24;
      readonly kind: "subagent";
      readonly providerInstanceId?: string | undefined;
      readonly childThreadId?: Wire10;
    }
  | {
      readonly command?: Wire24;
      readonly itemId?: Wire10;
      readonly sourceThreadId?: Wire10;
      readonly taskId: string;
      readonly description?: Wire10;
      readonly parentTaskId?: Wire10;
      readonly nativeItemId?: Wire10;
      readonly runId?: Wire10;
      readonly awaited?: Wire42;
      readonly needsUserAction?: Wire43;
      readonly needsUserActionAt?: Wire24;
      readonly kind: "command";
    }
  | {
      readonly command?: Wire24;
      readonly itemId?: Wire10;
      readonly sourceThreadId?: Wire10;
      readonly taskId: string;
      readonly description?: Wire10;
      readonly parentTaskId?: Wire10;
      readonly nativeItemId?: Wire10;
      readonly runId?: Wire10;
      readonly awaited?: Wire42;
      readonly needsUserAction?: Wire43;
      readonly needsUserActionAt?: Wire24;
      readonly kind: "monitor";
    }
  | {
      readonly command?: Wire24;
      readonly itemId?: Wire10;
      readonly sourceThreadId?: Wire10;
      readonly taskId: string;
      readonly description?: Wire10;
      readonly parentTaskId?: Wire10;
      readonly nativeItemId?: Wire10;
      readonly runId?: Wire10;
      readonly awaited?: Wire42;
      readonly needsUserAction?: Wire43;
      readonly needsUserActionAt?: Wire24;
      readonly kind: "background_task";
    }
  | {
      readonly command?: Wire24;
      readonly itemId?: Wire10;
      readonly sourceThreadId?: Wire10;
      readonly taskId: string;
      readonly description?: Wire10;
      readonly parentTaskId?: Wire10;
      readonly nativeItemId?: Wire10;
      readonly runId?: Wire10;
      readonly awaited?: Wire42;
      readonly needsUserAction?: Wire43;
      readonly needsUserActionAt?: Wire24;
      readonly kind?: string | undefined;
    };

export type Wire44 = {
  readonly objective: string;
  readonly status:
    | "active"
    | "paused"
    | "blocked"
    | "usage_limited"
    | "budget_limited"
    | "complete";
  readonly startedAt?: Wire24;
  readonly resumeOnWake?: true | undefined;
  readonly tokensUsed?: Wire21;
  readonly tokenBudget?: number | null | undefined;
  readonly timeUsedSeconds?: Wire21;
  readonly checks?: Wire21;
  readonly lastCheck?: Wire24;
};

export type Wire45 = {
  readonly requestId?: Wire10;
  readonly runId: string;
  readonly resetAt: string;
  readonly autoResume: boolean;
  readonly snooze?: Wire8;
};

export type Wire46 = globalThis.ReadonlyArray<string> | undefined;

export type Wire47 = {
  readonly id: string;
  readonly name: string;
  readonly icon?:
    | { readonly kind: "lucide"; readonly name: string; readonly color: Wire1 }
    | Wire3
    | Wire4
    | undefined;
};

export type Wire49 = {
  readonly mcpServers?: { readonly [x: string]: boolean };
  readonly skills?: { readonly [x: string]: boolean };
};

export type Wire48 = Wire49 | undefined;

export type Wire51 = globalThis.ReadonlyArray<Wire5>;

export type Wire50 = Wire51 | undefined;

export type Wire52 = "team" | "turns" | undefined;

export type Wire53 = number | undefined;

export type Wire54 = {
  readonly worktreePath?: string | null | undefined;
  readonly modelSelection: Wire5;
  readonly threadId: string;
};

export type Wire55 =
  | {
      readonly openedAt: number;
      readonly scoredAt?: number | undefined;
      readonly score: number;
      readonly picks: globalThis.ReadonlyArray<{ readonly query: string; readonly at: number }>;
    }
  | null
  | undefined;

export type Wire57 = "renamed" | "unchanged" | "failed";

export type Wire56 = {
  readonly status: Wire57;
  readonly message?: Wire24;
  readonly requestId: string;
  readonly completedAt: string;
};

export type Wire11 = {
  readonly createdBy: Wire12;
  readonly creationSource: Wire13;
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly providerInstanceId: string;
  readonly modelSelection: Wire5;
  readonly runtimeMode: Wire14;
  readonly interactionMode: Wire15;
  readonly branch: string | null;
  readonly worktreePath: string | null;
  readonly linkedPullRequest?: Wire16 | null | undefined;
  readonly pullRequests?: globalThis.ReadonlyArray<Wire17> | undefined;
  readonly branchPullRequest?: Wire16 | null | undefined;
  readonly issues?: globalThis.ReadonlyArray<Wire25> | undefined;
  readonly lineage: Wire27;
  readonly forkedFrom: Wire28 | null;
  readonly activeProviderThreadId: string | null;
  readonly historyOrigin?: Wire29;
  readonly linkOrigin?: Wire30;
  readonly delegatedFrom?: Wire32;
  readonly workflowRun?: Wire33;
  readonly handoff?: Wire34;
  readonly movedFrom?: Wire35;
  readonly latestRunId: string | null;
  readonly latestRunRequestedAt?: string | null | undefined;
  readonly latestRunStartedAt?: string | null | undefined;
  readonly latestRunCompletedAt?: string | null | undefined;
  readonly latestRunStopRequested?: Wire8;
  readonly latestRunBackgroundWake?: Wire8;
  readonly latestRunQuiet?: Wire8;
  readonly latestRunPermissionDenied?: Wire8;
  readonly activeRunId: string | null;
  readonly activityRunStartedAt?: string | null | undefined;
  readonly activityRunStatus?: "preparing" | "starting" | "running" | "waiting" | null | undefined;
  readonly blockedOnThreadWait?: Wire8;
  readonly handoffBlocked?: true | undefined;
  readonly status: "idle" | Wire36;
  readonly lastError?: string | null | undefined;
  readonly lastErrorClass?: Wire37 | null | undefined;
  readonly lastErrorCode?: string | null | undefined;
  readonly usageLimitResetAt?: string | null | undefined;
  readonly pendingRuntimeRequest: {
    readonly id: string;
    readonly kind: Wire38;
    readonly createdAt: string;
    readonly blocking?: Wire8;
    readonly userOnly?: Wire8;
  } | null;
  readonly pendingGuestMessageCount?: Wire21;
  readonly latestVisibleMessage: {
    readonly id: string;
    readonly role: Wire40;
    readonly text: string;
    readonly updatedAt: string;
  } | null;
  readonly latestUserMessageAt: string | null;
  readonly latestUserAuthoredMessageAt?: string | null | undefined;
  readonly hasActionableProposedPlan: boolean;
  readonly pendingBackgroundTasks?: globalThis.ReadonlyArray<Wire41> | undefined | undefined;
  readonly runningSubagentCount?: Wire21;
  readonly providerInstanceHistory?: globalThis.ReadonlyArray<string> | undefined | undefined;
  readonly goal?: Wire44 | null | undefined;
  readonly itemCount: number;
  readonly visibleItemCount: number;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly archivedAt: string | null;
  readonly settledOverride: "settled" | "active" | null;
  readonly settledAt: string | null;
  readonly unsettledAt?: string | null | undefined;
  readonly snoozedUntil?: string | null | undefined;
  readonly snoozedAt?: string | null | undefined;
  readonly limitRecovery?: Wire45 | null | undefined;
  readonly pinnedAt?: string | null | undefined;
  readonly autoSettleDisabledAt?: string | null | undefined;
  readonly pinOrderKey?: string | null | undefined;
  readonly activeOrderKey?: string | null | undefined;
  readonly activeOrderAt?: string | null | undefined;
  readonly tags?: Wire46;
  readonly group?: Wire47 | null | undefined;
  readonly toolOverrides?: Wire48;
  readonly lastResultAt?: string | null | undefined;
  readonly teamMembers?: Wire50;
  readonly teamMode?: Wire52;
  readonly teamMaxTurns?: Wire53;
  readonly teamPeers?: globalThis.ReadonlyArray<Wire54> | undefined;
  readonly lastVisitedAt?: string | null | undefined;
  readonly opens?: Wire55;
  readonly titleRegeneration?:
    | { readonly requestId: string; readonly startedAt: string }
    | null
    | undefined;
  readonly lastTitleRegeneration?: Wire56 | null | undefined;
  readonly deletedAt: string | null;
};

export type Wire59 = {
  readonly threadId: string;
  readonly environmentId?: Wire10;
  readonly title?: Wire24;
};

export type Wire58 = Wire59 | undefined;

export type Wire62 = {
  readonly role: string;
  readonly name?: string;
  readonly value?: string;
  readonly description?: string;
  readonly bounds: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  } | null;
  readonly state?: {
    readonly active?: Wire8;
    readonly busy?: Wire8;
    readonly checked?: "on" | "off" | "mixed" | undefined;
    readonly editable?: Wire8;
    readonly enabled?: Wire8;
    readonly expanded?: Wire8;
    readonly focused?: Wire8;
    readonly selected?: Wire8;
    readonly visible?: Wire8;
  };
  readonly actions?: globalThis.ReadonlyArray<string>;
  readonly children: globalThis.ReadonlyArray<Wire62>;
};

export type Wire61 = {
  readonly type: "image";
  readonly id: string;
  readonly name: string;
  readonly mimeType: string;
  readonly sizeBytes: number;
  readonly source?:
    | {
        readonly kind: "snap-shot";
        readonly capturedAt: string;
        readonly appName: string;
        readonly windowTitle: string;
        readonly accessibleText?: string | undefined;
        readonly accessibility?:
          | { readonly format: "flat-text"; readonly text: string; readonly truncated: boolean }
          | {
              readonly format: "element-tree";
              readonly coordinateSpace: "captured-image";
              readonly imageSize: { readonly width: number; readonly height: number };
              readonly truncated: boolean;
              readonly root: Wire62;
            }
          | undefined;
        readonly appIdentifier?: string | undefined;
        readonly appIconDataUrl?: string | undefined;
      }
    | undefined;
};

export type Wire63 = {
  readonly type: "file";
  readonly id: string;
  readonly name: string;
  readonly mimeType: string;
  readonly sizeBytes: number;
  readonly source?: { readonly _tag: "pasted-text" } | undefined;
  readonly fullSizeBytes?: number;
};

export type Wire60 =
  | Wire61
  | Wire63
  | {
      readonly type: string;
      readonly id: string;
      readonly name: string;
      readonly mimeType: string;
      readonly sizeBytes: number;
    };

export type Wire64 = string | undefined;

export type Wire66 = string | undefined;

export type Wire65 =
  | { readonly type: "root"; readonly branch?: Wire66 }
  | { readonly type: "existing_worktree"; readonly worktreePath: string; readonly branch?: Wire66 }
  | {
      readonly type: "worktree";
      readonly baseRef: string;
      readonly branch?: Wire66;
      readonly startFromOrigin?: Wire8;
      readonly repositories?: globalThis.ReadonlyArray<{ readonly path: string }> | undefined;
      readonly discoveredOptional?: Wire8;
    }
  | undefined;

export type Wire68 = "strong" | "weak" | "none";

export type Wire67 = {
  readonly driver: string;
  readonly nativeId: string | null;
  readonly strength: Wire68;
  readonly fingerprint?: Wire10;
  readonly ordinal?: Wire21;
};

export type Wire69 =
  | {
      readonly environmentId: string;
      readonly threadId: string;
      readonly label: string;
      readonly title?: Wire24;
      readonly runId?: Wire10;
      readonly stoppedThere?: Wire8;
      readonly stopCount?: Wire21;
    }
  | undefined;

export type Wire70 = Wire5 | undefined;

export type Wire71 = string | undefined;

export type Wire72 = number | undefined;

export type Wire73 = {
  readonly cursorStoreCwd?: Wire10;
  readonly modelSelection?: Wire70;
  readonly title?: string | null | undefined;
  readonly updatedAt?: string | null | undefined;
  readonly itemIdentityVersion?: 2 | undefined;
  readonly forkHeadMessageId?: Wire10;
  readonly claudeAttachmentBudget?:
    | { readonly bytesUsed: number; readonly pagesUsed: number }
    | undefined;
  readonly claudeDeliveredAppContext?: { readonly [x: string]: string } | undefined;
  readonly deliveredInstructions?:
    | {
        readonly nativeThreadId: string;
        readonly instructions?: Wire24;
        readonly runtimeInstructions?: Wire24;
      }
    | undefined;
};

export type Wire74 = Wire67 | undefined;

export type Wire75 =
  | {
      readonly usedTokens: number;
      readonly maxTokens?: number | null | undefined;
      readonly inputTokens?: Wire21;
      readonly cachedInputTokens?: Wire21;
      readonly outputTokens?: Wire21;
      readonly reasoningOutputTokens?: Wire21;
      readonly promptCacheTtlMs?: Wire72;
      readonly autoCompactThreshold?: Wire72;
      readonly promptCacheExpiresAt?: Wire24;
      readonly updatedAt: string;
    }
  | undefined;

export type Wire76 = globalThis.ReadonlyArray<string> | undefined;

export type Wire77 = { readonly inputTokens: number; readonly outputTokens: number } | undefined;

export type Wire79 = "accept" | "acceptForSession" | "acceptAlways" | "decline" | "cancel";

export type Wire78 = Wire79 | undefined;

export type Wire81 = { readonly [x: string]: unknown };

export type Wire80 = Wire81 | undefined;

export type Wire85 = "completed" | "failed" | "cancelled" | "updated" | "unknown";

export type Wire84 = {
  readonly host: string;
  readonly repository: string;
  readonly number: number;
  readonly watchStartedAt: string;
  readonly headSha: string | null;
  readonly watchEnded?: Wire8;
  readonly section?:
    | { readonly text: string; readonly outcome: Wire85; readonly summary: string }
    | undefined;
};

export type Wire83 =
  | {
      readonly kind: "delegated_task";
      readonly taskIds: globalThis.ReadonlyArray<string>;
      readonly childThreadId?: Wire10;
    }
  | { readonly kind: "background_task"; readonly work: "subagent"; readonly childThreadId?: Wire10 }
  | { readonly kind: "background_command"; readonly commandCount?: Wire72 }
  | { readonly kind: "subagent"; readonly childThreadId?: Wire10 }
  | { readonly kind: "command"; readonly commandCount?: Wire72 }
  | {
      readonly kind: "monitor";
      readonly pullRequest?: Wire84 | undefined;
      readonly approvalBatch?:
        | { readonly total: number; readonly lines: globalThis.ReadonlyArray<string> }
        | undefined;
      readonly otherPullRequests?: globalThis.ReadonlyArray<Wire84> | undefined;
    }
  | { readonly kind: "background_task" }
  | { readonly kind: "system"; readonly launchedThreadId?: Wire10 }
  | { readonly kind?: string | undefined };

export type Wire86 = globalThis.ReadonlyArray<Wire59> | undefined;

export type Wire82 =
  | {
      readonly source: Wire83;
      readonly sourceRunId?: Wire10;
      readonly outcome: Wire85;
      readonly summary: string;
      readonly detail?: Wire24;
      readonly threads?: Wire86;
    }
  | undefined;

export type Wire87 =
  | { readonly environmentId: string; readonly threadId: string; readonly title: string }
  | undefined;

export type Wire88 = "beforeCacheExpires" | "onReturn" | undefined;

export type Wire89 =
  | {
      readonly version: 1;
      readonly guest?:
        | {
            readonly guestMessageId: string;
            readonly name: string;
            readonly text: string;
            readonly shareId?: Wire10;
          }
        | undefined;
      readonly records: globalThis.ReadonlyArray<unknown>;
    }
  | undefined;

export type Wire91 = { readonly width: number; readonly height: number };

export type Wire90 = { readonly [x: string]: Wire91 } | undefined;

export type Wire92 = string | null;

export type Wire93 = "draft" | "active" | "completed" | "superseded";

export type Wire94 = true | undefined;

export type Wire95 = {
  readonly id: string;
  readonly text: string;
  readonly status: "pending" | "running" | "completed";
  readonly durationAnchorAt?: Wire24;
  readonly durationMs?: Wire21;
};

export type Wire98 = {
  readonly cursor: string;
  readonly itemCount: number;
  readonly lastOrdinal: number;
  readonly deferredTurn?: true;
};

export type Wire99 = "browser" | "computer" | undefined;

export type Wire100 =
  | {
      readonly _tag: "website";
      readonly pageUrl: string;
      readonly faviconUrl?: string | undefined;
      readonly faviconUrlDark?: string | undefined;
    }
  | {
      readonly _tag: "native-app";
      readonly app:
        | { readonly _tag: "app-id"; readonly appId: string }
        | { readonly _tag: "display-name"; readonly displayName: string };
    }
  | {
      readonly _tag: "themed-logo";
      readonly logoUrl: string;
      readonly logoUrlDark?: string | undefined;
    }
  | undefined;

export type Wire101 =
  | {
      readonly key: string;
      readonly name: string;
      readonly kind: "browser" | "computer" | "integration";
      readonly icon?: Wire100;
    }
  | undefined;

export type Wire102 = string | null;

export type Wire103 = string | null;

export type Wire104 = string | null;

export type Wire105 = string | null;

export type Wire106 = Wire67 | null;

export type Wire107 = string | null;

export type Wire108 =
  | "idle"
  | "pending"
  | "running"
  | "waiting"
  | "completed"
  | "failed"
  | "cancelled"
  | "interrupted";

export type Wire109 = string | null;

export type Wire110 = string | null;

export type Wire111 = string | null;

export type Wire97 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "notification";
  readonly source: Wire83;
  readonly sourceRunId?: Wire10;
  readonly outcome: Wire85;
  readonly summary: string;
  readonly detail?: Wire24;
  readonly threads?: Wire86;
  readonly detailTruncated?: Wire8;
};

export type Wire112 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly createdBy: Wire12;
  readonly creationSource: Wire13;
  readonly type: "user_message";
  readonly messageId: string;
  readonly scheduledTaskId?: Wire10;
  readonly senderThreadId?: Wire10;
  readonly linkedSender?: Wire87;
  readonly idleCompaction?: Wire88;
  readonly workflowScript?: Wire8;
  readonly freshContext?: Wire8;
  readonly inputIntent: "turn_start" | "queued_turn" | "steer" | "promoted_queued_to_steer";
  readonly text: string;
  readonly textOmitted?: true;
  readonly context?: Wire89;
  readonly attachments: globalThis.ReadonlyArray<Wire60>;
  readonly modelSwitch?: { readonly from: Wire5; readonly to: Wire5 } | undefined;
};

export type Wire113 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "assistant_message";
  readonly phase?: "commentary" | "partial_answer" | "final_answer" | undefined;
  readonly delivery?: "async" | undefined;
  readonly messageId: string;
  readonly text: string;
  readonly textOmitted?: true;
  readonly attachments?: globalThis.ReadonlyArray<Wire60> | undefined;
  readonly mediaSizes?: Wire90;
  readonly streaming: boolean;
  readonly teamPeer?:
    | {
        readonly modelSelection: Wire5;
        readonly childThreadId: string;
        readonly round: number;
        readonly role?: "driver" | "reviewer" | undefined;
        readonly verdict?: "approved" | "changes_requested" | undefined;
      }
    | undefined;
};

export type Wire114 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "reasoning";
  readonly text: string;
  readonly textOmitted?: true;
  readonly streaming: boolean;
};

export type Wire115 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "proposed_plan";
  readonly planId: string;
  readonly markdown: string;
  readonly streaming: boolean;
};

export type Wire116 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "todo_list";
  readonly planId: string;
  readonly steps: globalThis.ReadonlyArray<Wire95>;
  readonly explanation?: Wire24;
};

export type Wire118 = { readonly [x: string]: globalThis.ReadonlyArray<Wire61 | Wire63> };

export type Wire117 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "user_input_request";
  readonly requestId: string;
  readonly questions: globalThis.ReadonlyArray<{
    readonly id: string;
    readonly header: string;
    readonly question: string;
    readonly options: globalThis.ReadonlyArray<{
      readonly label: string;
      readonly description: string;
      readonly value?: Wire24;
      readonly preview?: Wire24;
    }>;
    readonly multiSelect?: Wire8;
    readonly minSelections?: Wire72;
    readonly allowCustomAnswer?: Wire8;
    readonly initialAnswer?: Wire24;
    readonly required?: Wire8;
  }>;
  readonly questionAnswer?:
    | {
        readonly requestId: string;
        readonly questionTextById?: { readonly [x: string]: string } | undefined;
        readonly answers: Wire81;
        readonly attachmentsByQuestionId: Wire118;
      }
    | undefined;
  readonly answeredBy?: Wire58;
  readonly responseMode?: "message" | undefined;
};

export type Wire119 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "file_change";
  readonly fileName: string;
  readonly additions?: Wire21;
  readonly deletions?: Wire21;
  readonly diffStr?: Wire24;
  readonly oldStr?: Wire24;
  readonly newStr?: Wire24;
  readonly operation?: "create" | "edit" | "delete" | "move" | undefined;
  readonly changes?:
    | globalThis.ReadonlyArray<{
        readonly operation: string;
        readonly path: string;
        readonly oldPath?: Wire10;
        readonly fileType?: Wire10;
        readonly mimeType?: Wire10;
      }>
    | undefined;
};

export type Wire120 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "command_execution";
  readonly input: string;
  readonly savedOutputPath?: string | null | undefined;
  readonly description?: Wire24;
  readonly output?: Wire24;
  readonly outputOmitted?: Wire8;
  readonly outputIndicatesFailure?: Wire8;
  readonly exitCode?: number | undefined;
  readonly monitor?: Wire8;
  readonly completionWake?: "always" | undefined;
};

export type Wire121 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "file_search";
  readonly pattern?: Wire24;
  readonly results?:
    | globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly line?: Wire72;
        readonly column?: Wire72;
        readonly preview?: Wire24;
      }>
    | undefined;
};

export type Wire122 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "web_search";
  readonly patterns?: globalThis.ReadonlyArray<string> | undefined;
  readonly results?:
    | globalThis.ReadonlyArray<{
        readonly title?: Wire24;
        readonly url?: Wire10;
        readonly snippet?: Wire24;
      }>
    | undefined;
};

export type Wire123 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "approval_request";
  readonly requestId: string;
  readonly requestKind: Wire39;
  readonly prompt?: Wire24;
  readonly reason?: Wire24;
  readonly fullAccessOverride?: "ask_rule" | "provider_check" | undefined;
  readonly appName?: Wire24;
  readonly pushHooks?:
    | {
        readonly branch: string;
        readonly files: globalThis.ReadonlyArray<string>;
        readonly commands: globalThis.ReadonlyArray<{
          readonly name: string;
          readonly command: string;
        }>;
      }
    | undefined;
  readonly options?:
    | globalThis.ReadonlyArray<{
        readonly decision: Wire79;
        readonly label: string;
        readonly warning?: Wire10;
        readonly scope?: "project";
      }>
    | undefined;
};

export type Wire125 = {
  readonly path: string;
  readonly kind: string;
  readonly additions: number;
  readonly deletions: number;
};

export type Wire126 = {
  readonly count: number;
  readonly additions: number;
  readonly deletions: number;
};

export type Wire124 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "checkpoint";
  readonly checkpointId: string;
  readonly scopeId: string;
  readonly files: globalThis.ReadonlyArray<Wire125>;
  readonly filesTotal?: Wire126;
  readonly filesOmitted?: true;
};

export type Wire127 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "run_interrupt_request";
  readonly message: string;
  readonly stoppedBy?: Wire58;
  readonly unresponsiveAt?: string;
};

export type Wire128 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "run_interrupt_result";
  readonly message: string;
};

export type Wire129 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "system_notice";
  readonly message: string;
  readonly level?: "info" | "warning" | "error" | undefined;
  readonly mcpSignIn?: { readonly server: string; readonly requested?: true } | undefined;
};

export type Wire131 = {
  readonly class: Wire37;
  readonly message: string;
  readonly code: string | null;
  readonly retryable: boolean | null;
  readonly resetAt?: string | null | undefined;
  readonly verificationUrl?: string;
};

export type Wire130 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "error";
  readonly failure: Wire131;
  readonly retry?:
    | {
        readonly attempt: number;
        readonly maxAttempts: number | null;
        readonly retryDelayMs: number | null;
      }
    | undefined;
};

export type Wire132 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "compaction";
  readonly driver: string | null;
  readonly summary?: Wire24;
  readonly beforeTokenCount?: Wire21;
  readonly afterTokenCount?: Wire21;
};

export type Wire133 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "handoff";
  readonly contextHandoffId: string;
  readonly fromProviderThreadIds: globalThis.ReadonlyArray<string>;
  readonly toProviderThreadId: string;
  readonly fromProviderInstanceIds: globalThis.ReadonlyArray<string>;
  readonly toProviderInstanceId: string;
  readonly fromModelSelections?: globalThis.ReadonlyArray<Wire5> | undefined;
  readonly toModel?: Wire24;
  readonly strategy:
    | "delta_since_target_last_seen"
    | "fork_delta_summary"
    | "full_thread_summary"
    | "checkpoint_summary"
    | "manual_context";
  readonly summary?: Wire24;
};

export type Wire134 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId?: Wire10;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "fork";
  readonly source:
    | { readonly type: "run"; readonly threadId: string; readonly runId: string }
    | { readonly type: "node"; readonly nodeId: string }
    | {
        readonly type: "provider_thread";
        readonly providerThreadId: string;
        readonly providerTurnId?: Wire10;
      };
  readonly targetThreadId: string;
};

export type Wire135 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "thread_created";
  readonly targetThreadId: string;
  readonly targetRunId: string | null;
  readonly targetProviderInstanceId: string;
  readonly targetModel: string;
};

export type Wire136 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "secret_request";
  readonly label: string;
  readonly reason: string;
  readonly url?: Wire24;
  readonly placeholder?: Wire24;
  readonly delivery?: "file" | undefined;
  readonly fields?:
    | globalThis.ReadonlyArray<{
        readonly name: string;
        readonly label: string;
        readonly placeholder?: Wire24;
        readonly secret?: Wire8;
        readonly optional?: Wire8;
      }>
    | undefined;
  readonly secretStatus: "pending" | "saved" | "declined" | "cancelled";
};

export type Wire137 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "link_request";
  readonly url?: Wire10;
  readonly reason: string;
  readonly environmentId?: Wire10;
  readonly label?: Wire24;
  readonly hint?: Wire24;
  readonly requestedAccess?: Wire31;
  readonly linkStatus: "pending" | "linked" | "declined" | "cancelled" | "failed";
  readonly linkedEnvironmentId?: Wire10;
  readonly linkedLabel?: Wire24;
  readonly linkedAccess?: Wire31;
  readonly failure?: Wire24;
};

export type Wire139 = {
  readonly turns: number;
  readonly textTurns: number;
  readonly truncated: boolean;
  readonly entries: globalThis.ReadonlyArray<{
    readonly turn: number;
    readonly type: "user" | "assistant" | "tool";
    readonly tool?: string;
    readonly outcome?: "ok" | "error" | "unfinished";
    readonly durationMs?: number;
    readonly length?: number;
    readonly text?: string;
  }>;
};

export type Wire138 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "feedback_request";
  readonly preview: {
    readonly kind: "bug" | "confusing" | "missing_capability" | "wrong_docs" | "other";
    readonly subject: string;
    readonly expected: string;
    readonly actual: string;
    readonly workaround: string;
    readonly trace: Wire139 | null;
  };
  readonly conversationTrace?: Wire139;
  readonly feedbackStatus: "pending" | "sent" | "declined" | "cancelled";
};

export type Wire140 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "handoff_request";
  readonly environmentId?: Wire10;
  readonly label?: Wire24;
  readonly projectId?: Wire10;
  readonly continuationPrompt?: Wire24;
  readonly handoffStatus: "pending" | "accepted" | "declined" | "cancelled";
  readonly acceptedEnvironmentId?: Wire10;
  readonly acceptedLabel?: Wire24;
  readonly acceptedHandoffId?: Wire10;
  readonly failure?: Wire24;
};

export type Wire141 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "subagent";
  readonly subagentId: string;
  readonly origin: "provider_native" | "app_owned";
  readonly driver: string;
  readonly providerInstanceId: string;
  readonly childThreadId: string | null;
  readonly remoteChild?: Wire69;
  readonly prompt: string;
  readonly progress?: Wire24;
  readonly result: string | null;
  readonly promptOmitted?: true;
  readonly resultOmitted?: true;
};

export type Wire143 = unknown | undefined;

export type Wire142 = {
  readonly deferredWork?: Wire98;
  readonly toolNonExecutionKind?: Wire24;
  readonly toolSurface?: Wire99;
  readonly toolIcon?: Wire100;
  readonly toolSource?: Wire101;
  readonly id: string;
  readonly threadId: string;
  readonly runId: Wire102;
  readonly nodeId: Wire103;
  readonly providerThreadId: Wire104;
  readonly providerTurnId: Wire105;
  readonly nativeItemRef: Wire106;
  readonly parentItemId: Wire107;
  readonly ordinal: number;
  readonly status: Wire108;
  readonly title: Wire109;
  readonly startedAt: Wire110;
  readonly completedAt: Wire111;
  readonly updatedAt: string;
  readonly type: "dynamic_tool";
  readonly toolName: string | null;
  readonly viewedImagePath?: Wire10;
  readonly viewedImageDimensions?: Wire91 | undefined;
  readonly input: unknown;
  readonly output?: Wire143;
  readonly outputOmitted?: Wire8;
  readonly outputExpired?: true | undefined;
};

export type Wire96 =
  | Wire97
  | Wire112
  | Wire113
  | Wire114
  | Wire115
  | Wire116
  | Wire117
  | Wire119
  | Wire120
  | Wire121
  | Wire122
  | Wire123
  | Wire124
  | Wire127
  | Wire128
  | Wire129
  | Wire130
  | Wire132
  | Wire133
  | Wire134
  | Wire135
  | Wire136
  | Wire137
  | Wire138
  | Wire140
  | Wire141
  | Wire142;

export type Wire144 = {
  readonly threadId: string;
  readonly runId?: Wire10;
  readonly checkpointId?: Wire10;
  readonly turnItemId?: Wire10;
  readonly providerThreadRef?: Wire74;
  readonly providerTurnRef?: Wire74;
};

export type Wire145 = "local" | "inherited" | "synthetic";

export type Wire146 =
  | { readonly type: "latest_stable" }
  | { readonly type: "run"; readonly runId: string }
  | { readonly type: "checkpoint"; readonly checkpointId: string };

export type Wire147 = globalThis.ReadonlyArray<{
  readonly provider: string;
  readonly model: string;
}>;

export type Wire148 = {
  readonly [x: string]: {
    readonly hiddenModels?: globalThis.ReadonlyArray<string> | undefined;
    readonly modelOrder?: globalThis.ReadonlyArray<string> | undefined;
  };
};

export type Wire151 = "any-local-files" | "uncommitted-changes" | "tracked-changes";

export type Wire150 = Wire151 | undefined;

export type Wire152 = number | null;

export type Wire154 = number | null;

export type Wire153 = Wire154 | undefined;

export type Wire149 =
  | { readonly mode: "off" }
  | {
      readonly mode: "custom";
      readonly rules: {
        readonly worktreeKeepWhen?: Wire150;
        readonly worktreeAfterDays: Wire152;
        readonly worktreeSettledAfterDays?: Wire153;
        readonly worktreeOnMerge: boolean;
        readonly worktreeOnDelete: boolean;
        readonly worktreeUnchanged: boolean;
      };
    }
  | null;

export type Wire155 = Wire152 | undefined;

export type Wire156 = "turn" | "paragraph";

export type Wire157 = "off" | "on-request" | "auto";

export type Wire160 = { readonly provider: string; readonly reference: string };

export type Wire159 = string | Wire160;

export type Wire158 = Wire159 | undefined;

export type Wire161 = "auto" | "cpu" | string;

export type Wire162 = "never" | "immediately" | "min_2" | "min_5" | "min_10" | "min_15" | "hour_1";

export type Wire163 = globalThis.ReadonlyArray<{
  readonly term: string;
  readonly aliases: globalThis.ReadonlyArray<string>;
}>;

export type Wire164 = Wire5 | null;

export type Wire165 = globalThis.ReadonlyArray<Wire9>;

export type Wire166 = Wire5 | null;

export type Wire167 = Wire5 | null;

export type Wire170 = "repo_conventions" | "conventional_commits" | "custom";

export type Wire169 = {
  readonly mode?: Wire170 | undefined;
  readonly customInstructions?: Wire24;
  readonly followChangeRequestTemplates?: Wire8;
};

export type Wire168 = Wire169 | string;

export type Wire171 = "static" | "semantic" | "custom";

export type Wire173 = "merge" | "squash" | "rebase" | "fast-forward";

export type Wire172 = Wire173 | null;

export type Wire174 = number | null;

export type Wire175 = { readonly [x: string]: { readonly enabled?: boolean } };

export type Wire176 = globalThis.ReadonlyArray<{
  readonly kind?: "ssh";
  readonly id: string;
  readonly label: string;
  readonly target: string;
  readonly identityFile?: Wire10;
  readonly port?: number | undefined;
}>;

export type Wire177 = globalThis.ReadonlyArray<{
  readonly kind: "eas";
  readonly id: string;
  readonly label: string;
  readonly appId?: Wire10;
  readonly accessToken?: Wire159;
  readonly maxSessionMinutes?: number;
  readonly idleMinutes?: number;
  readonly maxConcurrentSessions?: number;
}>;

export type Wire178 = globalThis.ReadonlyArray<{
  readonly kind: "simlock";
  readonly id: string;
  readonly label: string;
  readonly gatewayUrl: string;
  readonly agentToken?: Wire159;
  readonly maxLeases?: number;
  readonly maxLeaseMinutes?: number;
}>;

export type Wire180 = "onReturn" | "beforeCacheExpires" | "off";

export type Wire179 = boolean | Wire180;

export type Wire181 =
  | { readonly kind: "after"; readonly minutes: number }
  | {
      readonly kind: "at";
      readonly day:
        | "today"
        | "tomorrow"
        | "monday"
        | "tuesday"
        | "wednesday"
        | "thursday"
        | "friday"
        | "saturday"
        | "sunday";
      readonly time: string;
    };

export type Wire182 = {
  readonly [x: string]: {
    readonly value: unknown;
    readonly stamp: { readonly ms: number; readonly counter: number; readonly envId: string };
  };
};

export type Wire183 = "balanced" | "performance" | "battery-saver" | "custom";

export type Wire184 = "balanced" | "performance" | "battery-saver";

export type Wire185 = {
  readonly automaticGitFetchInterval?: number;
  readonly providerHealthRefreshInterval?: number;
  readonly hostPowerMonitorActiveInterval?: number;
  readonly hostPowerMonitorIdleInterval?: number;
  readonly pauseWhenHostLocked?: boolean;
  readonly pauseWhenHostLowPower?: boolean;
  readonly pauseWhenClientLowPower?: boolean;
  readonly pauseWhenOnBattery?: boolean;
};

export type Wire186 = number | undefined;

export type Wire187 = "" | "light" | "dark" | "system";

export type Wire188 = {
  readonly driver: string;
  readonly displayName?: Wire10;
  readonly accentColor?: Wire10;
  readonly environment?: globalThis.ReadonlyArray<{
    readonly name: string;
    readonly value?: Wire24;
    readonly sensitive?: Wire8;
    readonly valueRedacted?: boolean;
    readonly secret?: Wire160;
  }>;
  readonly enabled?: boolean;
  readonly usageAccess?: "allowed" | "denied";
  readonly config?: unknown;
};

export type Wire189 = { readonly [x: string]: unknown };

export type Wire190 = {
  readonly kind: "cliproxy" | "http";
  readonly label?: Wire10;
  readonly url: string;
  readonly managementKey?: Wire158;
  readonly enabled?: Wire8;
};

export type Wire191 = {
  readonly kind: "openaiCompatible" | "anthropic";
  readonly label?: Wire10;
  readonly baseUrl: string;
  readonly apiKey?: Wire158;
  readonly enabled?: Wire8;
};

export type Wire192 = number | "unlimited";

export type Wire193 = {
  readonly inputCostPerMillionTokens: number;
  readonly outputCostPerMillionTokens: number;
  readonly cacheReadCostPerMillionTokens?: number;
  readonly cacheWriteCostPerMillionTokens?: number;
};

export type Wire196 = {
  readonly name: string;
  readonly value?: Wire24;
  readonly sensitive?: Wire8;
  readonly valueRedacted?: boolean;
  readonly storedAs?: { readonly server: string; readonly variable: string };
};

export type Wire195 =
  | {
      readonly type: "stdio";
      readonly command: string;
      readonly args?: globalThis.ReadonlyArray<string> | undefined;
      readonly env?: globalThis.ReadonlyArray<Wire196> | undefined;
    }
  | {
      readonly type: "http";
      readonly url: string;
      readonly headers?: globalThis.ReadonlyArray<Wire196> | undefined;
      readonly oauth?: {
        readonly clientId: string;
        readonly issuer?: string;
        readonly tokenEndpoint?: string;
        readonly clientSecret?: {
          readonly value?: Wire24;
          readonly sensitive?: Wire8;
          readonly valueRedacted?: boolean;
          readonly storedAs?: { readonly server: string };
        };
      };
    };

export type Wire194 = { readonly enabled?: Wire8; readonly transport: Wire195 };

export type Wire197 = {
  readonly projectId: string;
  readonly instanceId: string;
  readonly server: "t3-code" | "t3-code-direct";
  readonly tool: string;
};

export type Wire198 = globalThis.ReadonlyArray<string | unknown>;

export type Wire199 = globalThis.ReadonlyArray<{
  readonly term: string;
  readonly aliases: globalThis.ReadonlyArray<string>;
}>;

export type ProjectSnapshot = {
  readonly projects: globalThis.ReadonlyArray<{
    readonly id: string;
    readonly title: string;
    readonly workspaceRoot: string;
    readonly repositoryIdentity?:
      | {
          readonly canonicalKey: string;
          readonly locator: {
            readonly source: "git-remote";
            readonly remoteName: string;
            readonly remoteUrl: string;
          };
          readonly webUrl?: string;
          readonly rootPath?: string;
          readonly displayName?: string;
          readonly provider?: string;
          readonly owner?: string;
          readonly name?: string;
          readonly origin?: {
            readonly canonicalKey: string;
            readonly remoteUrl?: string;
            readonly displayName?: string;
          };
        }
      | null
      | undefined;
    readonly faviconPath?: string | null | undefined;
    readonly projectIcon?:
      | {
          readonly kind: "lucide";
          readonly name: string;
          readonly color: Wire1;
          readonly monogramText?: Wire2;
          readonly monogram?: Wire2;
        }
      | Wire3
      | Wire4
      | { readonly kind: string }
      | null
      | undefined;
    readonly defaultModelSelection: Wire5 | null;
    readonly defaultThreadEnvMode?: Wire7 | null | undefined;
    readonly autoPull?: Wire8;
    readonly scripts: globalThis.ReadonlyArray<Wire9>;
    readonly trackedFolders?:
      | globalThis.ReadonlyArray<{
          readonly path: string;
          readonly name: string;
          readonly discovered?: Wire8;
        }>
      | undefined;
    readonly pinnedAt?: string | null | undefined;
    readonly archivedAt?: string | null | undefined;
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly deletedAt: string | null;
  }>;
  readonly updatedAt: string;
};

export type ThreadShellSnapshot = {
  readonly schemaVersion: number;
  readonly snapshotSequence: number;
  readonly threads: globalThis.ReadonlyArray<Wire11>;
  readonly archivedThreads: globalThis.ReadonlyArray<Wire11>;
};

export type ThreadSnapshot = {
  readonly schemaVersion: number;
  readonly snapshotSequence: number;
  readonly projection: {
    readonly thread: {
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly id: string;
      readonly projectId: string;
      readonly title: string;
      readonly providerInstanceId: string;
      readonly modelSelection: Wire5;
      readonly runtimeMode: Wire14;
      readonly interactionMode: Wire15;
      readonly branch: string | null;
      readonly worktreePath: string | null;
      readonly linkedPullRequest?: Wire16 | null | undefined;
      readonly pullRequests?: globalThis.ReadonlyArray<Wire17> | undefined;
      readonly branchPullRequest?: Wire16 | null | undefined;
      readonly issues?: globalThis.ReadonlyArray<Wire25> | undefined;
      readonly activeProviderThreadId: string | null;
      readonly historyOrigin?: Wire29;
      readonly linkOrigin?: Wire30;
      readonly delegatedFrom?: Wire32;
      readonly launchedFrom?: Wire58;
      readonly workflowRun?: Wire33;
      readonly handoff?: Wire34;
      readonly movedFrom?: Wire35;
      readonly movedSubagentBranches?: globalThis.ReadonlyArray<string> | undefined;
      readonly lineage: Wire27;
      readonly forkedFrom: Wire28;
      readonly createdAt: string;
      readonly updatedAt: string;
      readonly archivedAt: string | null;
      readonly settledOverride?: "settled" | "active" | null | undefined;
      readonly settledAt?: string | null | undefined;
      readonly unsettledAt?: string | null | undefined;
      readonly snoozedUntil?: string | null | undefined;
      readonly snoozedAt?: string | null | undefined;
      readonly lastSnoozeWakeAt?: string | null | undefined;
      readonly limitRecovery?: Wire45 | null | undefined;
      readonly guestShare?:
        | {
            readonly id: string;
            readonly host: string;
            readonly createdAt: string;
            readonly expiresAt: string;
            readonly guestName: string | null;
            readonly messages: globalThis.ReadonlyArray<{
              readonly id: string;
              readonly text: string;
              readonly status: "pending" | "sent" | "dismissed";
              readonly submittedAt: string;
              readonly attachments?: globalThis.ReadonlyArray<Wire60> | undefined;
            }>;
          }
        | null
        | undefined;
      readonly pinnedAt?: string | null | undefined;
      readonly autoSettleDisabledAt?: string | null | undefined;
      readonly pinOrderKey?: string | null | undefined;
      readonly activeOrderKey?: string | null | undefined;
      readonly activeOrderAt?: string | null | undefined;
      readonly tags?: Wire46;
      readonly group?: Wire47 | null | undefined;
      readonly toolOverrides?: Wire48;
      readonly lastResultAt?: string | null | undefined;
      readonly teamMembers?: Wire50;
      readonly teamMode?: Wire52;
      readonly teamMaxTurns?: Wire53;
      readonly teamPeers?: globalThis.ReadonlyArray<Wire54> | undefined;
      readonly lastVisitedAt?: string | null | undefined;
      readonly opens?: Wire55;
      readonly titleRegeneration?:
        | { readonly requestId: string; readonly startedAt: string }
        | null
        | undefined;
      readonly lastTitleRegeneration?: Wire56 | null | undefined;
      readonly titleRenamed?: Wire8;
      readonly rollbackRequestId?: Wire10;
      readonly rollbackFailure?:
        | { readonly requestId: string; readonly message: string }
        | null
        | undefined;
      readonly rollbackUnrestored?:
        | { readonly requestId: string; readonly repositories: globalThis.ReadonlyArray<string> }
        | null
        | undefined;
      readonly deletedAt: string | null;
    };
    readonly runs: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly threadId: string;
      readonly ordinal: number;
      readonly providerInstanceId: string;
      readonly modelSelection: Wire5;
      readonly providerThreadId: string | null;
      readonly userMessageId: string;
      readonly rootNodeId: string | null;
      readonly activeAttemptId: string | null;
      readonly status: Wire36;
      readonly queuePosition?: number | null | undefined;
      readonly queueHeld?: Wire8;
      readonly explicitQueue?: true | undefined;
      readonly steerWhenReadyRunId?: Wire10;
      readonly requestedAt: string;
      readonly startedAt: string | null;
      readonly completedAt: string | null;
      readonly checkpointId: string | null;
      readonly contextHandoffId: string | null;
      readonly restartContinuationOfRunId?: Wire10;
      readonly manualContinuationOfRunId?: Wire10;
      readonly usageLimitContinuationOfRunId?: Wire10;
      readonly delegatedTaskId?: Wire10;
      readonly workStartedAt?: Wire64;
      readonly restartCancelledBackgroundWork?:
        | globalThis.ReadonlyArray<{
            readonly kind: "subagent" | "shell" | "monitor" | "task";
            readonly label: string;
            readonly id?: Wire10;
            readonly awaited?: true | undefined;
            readonly runId?: Wire10;
          }>
        | undefined;
      readonly sourcePlanRef?: { readonly threadId: string; readonly planId: string } | undefined;
      readonly delegatedCompletion?:
        | {
            readonly disposition: "open" | "stopped" | "disposed";
            readonly reopenedAfterStop?: true;
            readonly nextGeneration: number;
            readonly delivery: {
              readonly generation: number;
              readonly messageId: string;
              readonly taskIds: globalThis.ReadonlyArray<string>;
            } | null;
          }
        | undefined;
      readonly workspacePreparation?: Wire65;
      readonly freshContext?: Wire8;
      readonly outputSchema?: { readonly [x: string]: Json } | undefined;
      readonly output?: { readonly value: Json; readonly submittedAt: string } | undefined;
      readonly permissionDenied?: true | undefined;
    }>;
    readonly attempts: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly nativeThreadId?: Wire24;
      readonly runId: string;
      readonly attemptOrdinal: number;
      readonly rootNodeId: string;
      readonly providerInstanceId: string;
      readonly providerThreadId: string;
      readonly providerTurnId: string | null;
      readonly reason: "initial" | "steering_restart" | "retry" | "provider_recovery";
      readonly status:
        | "pending"
        | "running"
        | "completed"
        | "interrupted"
        | "failed"
        | "cancelled"
        | "superseded";
      readonly startedAt: string | null;
      readonly completedAt: string | null;
      readonly startedModes?:
        | { readonly runtimeMode: Wire14; readonly interactionMode: Wire15 }
        | undefined;
    }>;
    readonly nodes: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly threadId: string;
      readonly runId: string | null;
      readonly parentNodeId: string | null;
      readonly rootNodeId: string;
      readonly kind:
        | "root_turn"
        | "assistant_message"
        | "reasoning"
        | "plan"
        | "todo_list"
        | "tool_call"
        | "approval_request"
        | "user_input_request"
        | "subagent"
        | "hook"
        | "system";
      readonly status:
        | "idle"
        | "pending"
        | "running"
        | "waiting"
        | "completed"
        | "interrupted"
        | "failed"
        | "cancelled"
        | "rolled_back";
      readonly countsForRun: boolean;
      readonly providerThreadId: string | null;
      readonly providerTurnId: string | null;
      readonly nativeItemRef: Wire67 | null;
      readonly runtimeRequestId: string | null;
      readonly checkpointScopeId: string | null;
      readonly startedAt: string | null;
      readonly completedAt: string | null;
    }>;
    readonly subagents: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly threadId: string;
      readonly runId: string | null;
      readonly parentNodeId: string;
      readonly origin: "provider_native" | "app_owned";
      readonly createdBy: Wire12;
      readonly driver: string;
      readonly providerInstanceId: string;
      readonly providerThreadId: string | null;
      readonly childThreadId: string | null;
      readonly remoteChild?: Wire69;
      readonly remoteResultRunId?: Wire10;
      readonly nativeTaskRef: Wire67 | null;
      readonly prompt: string;
      readonly title: string | null;
      readonly model: string | null;
      readonly modelSelection?: Wire70;
      readonly executedModel?: Wire24;
      readonly completionWake?: "always" | "settled_only" | undefined;
      readonly completionDelivery?:
        | {
            readonly state: "pending" | "claimed" | "acknowledged" | "delivered" | "disposed";
            readonly observedByRunId: string | null;
            readonly sharedRemoteResult?: true | undefined;
          }
        | undefined;
      readonly cancelledRunId?: Wire10;
      readonly status:
        | "idle"
        | "pending"
        | "running"
        | "waiting"
        | "completed"
        | "failed"
        | "cancelled"
        | "interrupted";
      readonly parked?: true | undefined;
      readonly progress?: Wire24;
      readonly workflow?:
        | {
            readonly name?: Wire10;
            readonly runHandles?:
              | {
                  readonly runId?: Wire10;
                  readonly transcriptDir?: Wire10;
                  readonly scriptPath?: Wire10;
                }
              | undefined;
            readonly phases: globalThis.ReadonlyArray<{
              readonly index: number;
              readonly title: string;
            }>;
            readonly agents: globalThis.ReadonlyArray<{
              readonly index: number;
              readonly label: string;
              readonly agentId?: Wire10;
              readonly childThreadId?: Wire10;
              readonly state: "queued" | "running" | "completed" | "failed";
              readonly stopped?: Wire8;
              readonly cached?: Wire8;
              readonly phaseIndex?: Wire21;
              readonly phaseTitle?: Wire10;
              readonly model?: Wire10;
              readonly effort?: Wire10;
              readonly speed?: Wire10;
              readonly attempt?: Wire21;
              readonly totalTokens?: Wire21;
              readonly toolCalls?: Wire21;
              readonly durationMs?: Wire21;
              readonly queuedAt?: Wire21;
              readonly startedAt?: Wire21;
              readonly completedAt?: Wire21;
              readonly prompt?: Wire71;
              readonly result?: Wire71;
            }>;
            readonly totalTokens?: Wire21;
            readonly toolCalls?: Wire21;
            readonly durationMs?: Wire21;
          }
        | undefined;
      readonly result: string | null;
      readonly startedAt: string | null;
      readonly completedAt: string | null;
      readonly updatedAt: string;
      readonly promptOmitted?: true;
      readonly resultOmitted?: true;
    }>;
    readonly providerSessions: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly driver: string;
      readonly providerInstanceId: string;
      readonly status: "starting" | "ready" | "running" | "waiting" | "stopped" | "error";
      readonly cwd: string;
      readonly model: string | null;
      readonly capabilities: {
        readonly sessions: {
          readonly supportsMultipleProviderThreadsPerSession: boolean;
          readonly supportsModelSwitchInSession: boolean;
          readonly supportsProviderSwitchingViaHandoff: boolean;
          readonly supportsRuntimeModeSwitchInSession: boolean;
          readonly pendingRequestsSurviveRestart: boolean;
        };
        readonly threads: {
          readonly canCreateEmptyThread: boolean;
          readonly canReadThreadSnapshot: boolean;
          readonly canRollbackThread: boolean;
          readonly canForkThread: boolean;
          readonly canForkFromTurn: boolean;
          readonly canForkWhileSourceRunning?: Wire8;
          readonly canForkFromSubagentThread: boolean;
          readonly exposesNativeThreadId: boolean;
        };
        readonly turns: {
          readonly supportsNativeGoals?: Wire8;
          readonly exposesNativeTurnId: boolean;
          readonly emitsTurnStarted: boolean;
          readonly emitsTurnCompleted: boolean;
          readonly supportsInterrupt: boolean;
          readonly supportsNativeResume?: Wire8;
          readonly supportsActiveSteering: boolean;
          readonly activeSteeringInterruptsTools?: Wire8;
          readonly activeSteeringAcceptsAttachments?: Wire8;
          readonly activeSteeringDuringCompaction?: Wire8;
          readonly supportsSteeringByInterruptRestart: boolean;
          readonly supportsQueuedMessages: boolean;
          readonly terminalStatusQuality: "strong" | "weak" | "none";
        };
        readonly streaming: {
          readonly streamsAssistantText: boolean;
          readonly streamsReasoning: boolean;
          readonly streamsToolOutput: boolean;
          readonly streamsPlanText: boolean;
          readonly emitsMessageCompleted: boolean;
        };
        readonly tools: {
          readonly exposesToolItemIds: boolean;
          readonly emitsToolStarted: boolean;
          readonly emitsToolCompleted: boolean;
          readonly emitsToolOutput: boolean;
          readonly supportsMcpTools: boolean;
          readonly supportsDynamicToolCallbacks: boolean;
          readonly supportsBackgroundWait?: Wire8;
        };
        readonly approvals: {
          readonly supportsCommandApproval: boolean;
          readonly supportsFileReadApproval: boolean;
          readonly supportsFileChangeApproval: boolean;
          readonly supportsApplyPatchApproval: boolean;
          readonly approvalsHaveNativeRequestIds: boolean;
          readonly approvalCallbacksAreLiveOnly: boolean;
          readonly approvalsCanOriginateFromSubagents: boolean;
        };
        readonly planning: {
          readonly emitsPlanUpdated: boolean;
          readonly emitsTodoList: boolean;
          readonly emitsProposedPlan: boolean;
          readonly supportsStructuredQuestions: boolean;
          readonly planDeltasHaveItemIds: boolean;
        };
        readonly subagents: {
          readonly supportsSubagents: boolean;
          readonly exposesSubagentThreadIds: boolean;
          readonly emitsSubagentLifecycle: boolean;
          readonly canWaitForSubagents: boolean;
          readonly canCloseSubagents: boolean;
          readonly canForkSubagentThread: boolean;
        };
        readonly context: {
          readonly acceptsSystemContext: boolean;
          readonly acceptsDeveloperContext: boolean;
          readonly acceptsSyntheticUserContext: boolean;
          readonly canGenerateSummaries: boolean;
          readonly canConsumeHandoffSummaries: boolean;
          readonly supportsDeltaHandoff: boolean;
          readonly supportsFullThreadHandoff: boolean;
          readonly maxRecommendedHandoffChars: number | null;
        };
        readonly checkpointing: {
          readonly appCanCheckpointFilesystem: boolean;
          readonly supportsNestedCheckpointScopes: boolean;
          readonly providerCanRollbackConversation: boolean;
          readonly providerRollbackReturnsSnapshot: boolean;
          readonly providerCanReadConversationSnapshot: boolean;
        };
        readonly identity: {
          readonly nativeThreadIds: Wire68;
          readonly nativeTurnIds: Wire68;
          readonly nativeItemIds: Wire68;
          readonly nativeRequestIds: Wire68;
        };
        readonly runtimePolicy?: { readonly enforcement: "native" | "client-boundary" } | undefined;
      };
      readonly extensionStatuses?:
        | globalThis.ReadonlyArray<{ readonly key: string; readonly text: string }>
        | undefined
        | undefined;
      readonly startupPhase?: string;
      readonly startupPhaseThreadId?: string;
      readonly createdAt: string;
      readonly updatedAt: string;
      readonly lastError: string | null;
    }>;
    readonly providerThreads: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly driver: string;
      readonly providerInstanceId: string;
      readonly providerSessionId: string | null;
      readonly appThreadId: string | null;
      readonly ownerNodeId: string | null;
      readonly nativeThreadRef: Wire67 | null;
      readonly nativeConversationHeadRef: Wire67 | null;
      readonly status: "not_loaded" | "idle" | "active" | "archived" | "closed" | "error";
      readonly firstRunOrdinal: number | null;
      readonly lastRunOrdinal: number | null;
      readonly handoffIds: globalThis.ReadonlyArray<string>;
      readonly forkedFrom: {
        readonly providerThreadId: string;
        readonly providerTurnId?: Wire10;
        readonly checkpointId?: Wire10;
      } | null;
      readonly pendingBackgroundTasks?: globalThis.ReadonlyArray<Wire41> | undefined | undefined;
      readonly rollbackKeptBackgroundWork?: true;
      readonly contextUsage?:
        | {
            readonly usedTokens: number;
            readonly totalProcessedTokens?: Wire21;
            readonly maxTokens?: Wire72;
            readonly inputTokens?: Wire21;
            readonly cachedInputTokens?: Wire21;
            readonly outputTokens?: Wire21;
            readonly reasoningOutputTokens?: Wire21;
            readonly lastUsedTokens?: Wire21;
            readonly lastInputTokens?: Wire21;
            readonly lastCachedInputTokens?: Wire21;
            readonly lastOutputTokens?: Wire21;
            readonly lastReasoningOutputTokens?: Wire21;
            readonly toolUses?: Wire21;
            readonly durationMs?: Wire21;
            readonly compactsAutomatically?: Wire8;
            readonly autoCompactThreshold?: Wire72;
            readonly cost?: { readonly amount: number; readonly currency: string } | undefined;
          }
        | null
        | undefined
        | undefined;
      readonly nativeMetadata?: Wire73 | null | undefined | undefined;
      readonly goal?: Wire44 | null | undefined | undefined;
      readonly createdAt: string;
      readonly updatedAt: string;
    }>;
    readonly providerTurns: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly providerThreadId: string;
      readonly nodeId: string;
      readonly runAttemptId: string | null;
      readonly nativeTurnRef: Wire67 | null;
      readonly nativeThreadRef?: Wire74;
      readonly ordinal: number;
      readonly status: "pending" | "running" | "completed" | "interrupted" | "failed" | "cancelled";
      readonly startedAt: string | null;
      readonly completedAt: string | null;
      readonly tokenUsage?: Wire75;
      readonly turnTokenUsage?:
        | {
            readonly usageScope: "main_agent";
            readonly cachedInputTokens?: Wire21;
            readonly cacheCreationTokens?: Wire21;
            readonly reasoningTokens?: Wire21;
            readonly hasSubagents: boolean;
            readonly models?: Wire76;
            readonly localCommand?: Wire8;
            readonly otherUsage?: Wire77;
            readonly usageStatus: "complete";
            readonly inputTokens: number;
            readonly outputTokens: number;
          }
        | {
            readonly usageScope: "main_agent";
            readonly cachedInputTokens?: Wire21;
            readonly cacheCreationTokens?: Wire21;
            readonly reasoningTokens?: Wire21;
            readonly hasSubagents: boolean;
            readonly models?: Wire76;
            readonly localCommand?: Wire8;
            readonly otherUsage?: Wire77;
            readonly usageStatus: "partial" | "unavailable";
            readonly inputTokens?: Wire21;
            readonly outputTokens?: Wire21;
          }
        | undefined;
      readonly model?: Wire10;
      readonly promptDropped?: true | undefined;
      readonly contextDeferred?: true | undefined;
    }>;
    readonly runtimeRequests: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly nodeId: string;
      readonly providerTurnId: string | null;
      readonly nativeRequestRef: Wire67 | null;
      readonly kind: Wire38;
      readonly status: "pending" | "resolved" | "expired" | "cancelled";
      readonly responseCapability:
        | {
            readonly type: "live";
            readonly providerSessionId: string;
            readonly supportsFeedback?: Wire8;
          }
        | { readonly type: "message" }
        | { readonly type: "not_resumable"; readonly reason: string };
      readonly createdAt: string;
      readonly resolvedAt: string | null;
      readonly decision?: Wire78;
      readonly feedback?: Wire24;
      readonly answers?: Wire80;
    }>;
    readonly messages: globalThis.ReadonlyArray<{
      readonly notification?: Wire82;
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly scheduledTaskId?: Wire10;
      readonly followsThreadSelection?: true | undefined;
      readonly senderThreadId?: Wire10;
      readonly linkedSender?: Wire87;
      readonly idleCompaction?: Wire88;
      readonly workflowScript?: Wire8;
      readonly id: string;
      readonly threadId: string;
      readonly runId: string | null;
      readonly nodeId: string | null;
      readonly role: Wire40;
      readonly text: string;
      readonly context?: Wire89;
      readonly attachments: globalThis.ReadonlyArray<Wire60>;
      readonly mediaSizes?: Wire90;
      readonly streaming: boolean;
      readonly createdAt: string;
      readonly updatedAt: string;
      readonly delegatedCompletion?:
        | {
            readonly parentRunId: string;
            readonly generation: number;
            readonly taskIds: globalThis.ReadonlyArray<string>;
          }
        | undefined;
      readonly askingProviderThreadId?: Wire10;
    }>;
    readonly plans: globalThis.ReadonlyArray<
      | {
          readonly id: string;
          readonly threadId: string;
          readonly runId: Wire92;
          readonly nodeId: string;
          readonly status: Wire93;
          readonly detailInTurnItem?: Wire94;
          readonly kind: "proposed_plan";
          readonly markdown: string;
        }
      | {
          readonly id: string;
          readonly threadId: string;
          readonly runId: Wire92;
          readonly nodeId: string;
          readonly status: Wire93;
          readonly detailInTurnItem?: Wire94;
          readonly kind: "todo_list";
          readonly steps: globalThis.ReadonlyArray<Wire95>;
          readonly explanation?: Wire24;
          readonly reportedByRunId?: Wire10;
        }
    >;
    readonly turnItems:
      | globalThis.ReadonlyArray<Wire96>
      | globalThis.ReadonlyArray<
          | Wire97
          | Wire112
          | Wire113
          | Wire114
          | Wire115
          | Wire116
          | Wire117
          | Wire119
          | Wire120
          | Wire121
          | Wire122
          | Wire123
          | Wire124
          | Wire127
          | Wire128
          | Wire129
          | Wire130
          | Wire132
          | Wire133
          | Wire134
          | Wire135
          | Wire136
          | Wire137
          | Wire138
          | Wire140
          | Wire141
          | Wire142
          | { readonly type: string }
        >;
    readonly checkpointScopes: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly threadId: string;
      readonly runId: string | null;
      readonly nodeId: string;
      readonly parentScopeId: string | null;
      readonly providerThreadId: string | null;
      readonly kind: "root_run" | "subagent" | "tool" | "provider_thread" | "manual";
      readonly ordinalWithinParent: number;
      readonly advancesAppRunCount: boolean;
      readonly cwd: string;
      readonly label?: string;
      readonly repositoryPath?: string;
      readonly createdAt: string;
    }>;
    readonly checkpoints: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly threadId: string;
      readonly scopeId: string;
      readonly runId: string | null;
      readonly nodeId: string;
      readonly parentCheckpointId: string | null;
      readonly ordinalWithinScope: number;
      readonly appRunOrdinal: number | null;
      readonly ref: string;
      readonly conversationOnly?: true | undefined;
      readonly status: "ready" | "missing" | "error" | "stale";
      readonly files: globalThis.ReadonlyArray<Wire125>;
      readonly filesTotal?: Wire126;
      readonly capturedAt: string;
    }>;
    readonly contextHandoffs: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly transferId?: string | null | undefined;
      readonly threadId: string;
      readonly targetRunId: string;
      readonly fromProviderThreadIds: globalThis.ReadonlyArray<string>;
      readonly toProviderThreadId: string;
      readonly coveredRunOrdinals: { readonly from: number; readonly to: number };
      readonly strategy:
        | "delta_since_target_last_seen"
        | "fork_delta_summary"
        | "full_thread_summary"
        | "checkpoint_summary"
        | "manual_context";
      readonly status: "pending" | "ready" | "failed" | "superseded";
      readonly summaryMessageId: string | null;
      readonly summaryText: string;
      readonly history?:
        | {
            readonly messages: globalThis.ReadonlyArray<{
              readonly role: "user" | "assistant";
              readonly text: string;
              readonly runStatus?: Wire24;
              readonly usageLimitResume?: Wire8;
              readonly automatedPrompt?: Wire8;
              readonly compactionCommand?: Wire8;
              readonly attachedComments?: Wire24;
              readonly attachedExcerpts?: Wire24;
              readonly threadId: string;
              readonly runId: string | null;
              readonly itemId: string;
              readonly providerThreadId: string | null;
              readonly status: string;
              readonly kind: string;
            }>;
            readonly coverage: string;
            readonly omittedItems: number;
            readonly omittedItemIds?: globalThis.ReadonlyArray<string> | undefined;
            readonly omittedRuns?:
              | globalThis.ReadonlyArray<{
                  readonly runId: string;
                  readonly throughOrdinal: number;
                }>
              | undefined;
          }
        | undefined;
      readonly delivery?:
        | {
            readonly nativeThreadId: string;
            readonly status: "pending" | "injected" | "inline";
            readonly runId?: Wire10;
            readonly itemIds: globalThis.ReadonlyArray<string>;
            readonly omittedItemIds?: globalThis.ReadonlyArray<string> | undefined;
          }
        | undefined;
      readonly bodyOmitted?: true | undefined;
      readonly detailInTurnItem?: true | undefined;
      readonly createdByProviderInstanceId: string | null;
      readonly createdAt: string;
      readonly updatedAt: string;
    }>;
    readonly contextTransfers: globalThis.ReadonlyArray<{
      readonly id: string;
      readonly type:
        | "fork"
        | "provider_handoff"
        | "merge_back"
        | "subagent_spawn"
        | "subagent_result";
      readonly sourceThreadId: string;
      readonly targetThreadId: string;
      readonly sourcePoint: Wire144;
      readonly basePoint: Wire144 | null;
      readonly sourceProviderInstanceId: string | null;
      readonly sourceTokenUsage?: Wire75;
      readonly targetProviderInstanceId: string | null;
      readonly targetRunId: string | null;
      readonly status:
        | "pending"
        | "resolved_native"
        | "resolved_portable"
        | "failed"
        | "consumed"
        | "superseded";
      readonly resolution:
        | { readonly strategy: "native_fork"; readonly providerThreadRef: Wire67 }
        | { readonly strategy: "portable_context"; readonly contextHandoffId: string }
        | { readonly strategy: "delta_context"; readonly contextHandoffId: string }
        | { readonly strategy: "fork_delta_context"; readonly contextHandoffId: string }
        | { readonly strategy: "checkpoint_context"; readonly contextHandoffId: string }
        | null;
      readonly createdBy: Wire12;
      readonly error: string | null;
      readonly createdAt: string;
      readonly updatedAt: string;
      readonly consumedAt: string | null;
    }>;
    readonly visibleTurnItems:
      | globalThis.ReadonlyArray<{
          readonly position: number;
          readonly visibility: Wire145;
          readonly sourceThreadId: string;
          readonly sourceItemId: string;
          readonly item: Wire96;
        }>
      | globalThis.ReadonlyArray<{
          readonly position: number;
          readonly visibility: Wire145;
          readonly sourceThreadId: string;
          readonly sourceItemId: string;
          readonly item:
            | Wire97
            | Wire112
            | Wire113
            | Wire114
            | Wire115
            | Wire116
            | Wire117
            | Wire119
            | Wire120
            | Wire121
            | Wire122
            | Wire123
            | Wire124
            | Wire127
            | Wire128
            | Wire129
            | Wire130
            | Wire132
            | Wire133
            | Wire134
            | Wire135
            | Wire136
            | Wire137
            | Wire138
            | Wire140
            | Wire141
            | Wire142
            | { readonly type: string };
        }>;
    readonly updatedAt: string;
  };
};

export type OrchestrationCommand =
  | {
      readonly type: "thread.stop";
      readonly commandId: string;
      readonly threadId: string;
      readonly reason?: Wire24;
      readonly stoppedBy?: Wire58;
      readonly stopDelegatedTasks?: Wire8;
    }
  | {
      readonly type: "thread.create";
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly commandId: string;
      readonly threadId: string;
      readonly projectId: string;
      readonly title: string;
      readonly titleRenamed?: Wire8;
      readonly modelSelection: Wire5;
      readonly runtimeMode: Wire14;
      readonly interactionMode: Wire15;
      readonly branch: string | null;
      readonly worktreePath: string | null;
      readonly toolOverrides?: Wire48;
      readonly reviewPullRequest?:
        | {
            readonly host: string;
            readonly repository: string;
            readonly number: number;
            readonly url: string;
          }
        | undefined;
      readonly teamMembers?: Wire50;
      readonly teamMode?: Wire52;
      readonly teamMaxTurns?: Wire53;
      readonly group?: Wire47 | undefined;
      readonly linkOrigin?: Wire30;
      readonly delegatedFrom?: Wire32;
      readonly launchedFrom?: Wire58;
      readonly workflowRun?: Wire33;
      readonly importedNativeThread?:
        | {
            readonly ref: {
              readonly driver: string;
              readonly nativeId: string;
              readonly strength: "strong";
            };
            readonly metadata?: Wire73 | undefined;
          }
        | undefined;
      readonly initialMessage?:
        | {
            readonly messageId: string;
            readonly text: string;
            readonly attachments: globalThis.ReadonlyArray<Wire60>;
            readonly context?: Wire89;
            readonly titleSeed?: Wire10;
            readonly scheduledTaskId?: Wire10;
            readonly senderThreadId?: Wire10;
            readonly linkedSender?: Wire87;
            readonly outputSchema?: { readonly [x: string]: Json } | undefined;
            readonly workspaceStrategy?: Wire65;
          }
        | undefined;
    }
  | { readonly type: "thread.archive"; readonly commandId: string; readonly threadId: string }
  | {
      readonly type: "thread.guest-share.close";
      readonly commandId: string;
      readonly threadId: string;
      readonly shareId?: Wire10;
    }
  | {
      readonly type: "thread.guest-message.dismiss";
      readonly commandId: string;
      readonly threadId: string;
      readonly guestMessageId: string;
    }
  | { readonly type: "thread.unarchive"; readonly commandId: string; readonly threadId: string }
  | {
      readonly type: "thread.delete";
      readonly commandId: string;
      readonly threadId: string;
      readonly onlyIfUnused?: Wire8;
    }
  | {
      readonly type: "thread.settle";
      readonly commandId: string;
      readonly threadId: string;
      readonly expectedLatestRunId?: Wire10;
      readonly settledAt?: Wire64;
    }
  | {
      readonly type: "thread.auto-settle";
      readonly commandId: string;
      readonly threadId: string;
      readonly snapshotAt: string;
      readonly settledAt?: Wire64;
    }
  | {
      readonly type: "thread.unsettle";
      readonly commandId: string;
      readonly threadId: string;
      readonly reason: "user";
      readonly restoreUnsettledAt?: string | null | undefined;
    }
  | {
      readonly type: "thread.snooze";
      readonly commandId: string;
      readonly threadId: string;
      readonly snoozedUntil: string;
    }
  | {
      readonly type: "thread.unsnooze";
      readonly commandId: string;
      readonly threadId: string;
      readonly reason: "user";
    }
  | {
      readonly type: "thread.auto-settle.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly enabled: boolean;
    }
  | {
      readonly type: "thread.pin";
      readonly commandId: string;
      readonly threadId: string;
      readonly orderKey?: Wire10;
    }
  | { readonly type: "thread.unpin"; readonly commandId: string; readonly threadId: string }
  | {
      readonly type: "thread.tag.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly tag: string;
      readonly tagged: boolean;
    }
  | {
      readonly type: "thread.group.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly group: Wire47 | null;
      readonly expectedGroup?: Wire47 | null | undefined;
    }
  | {
      readonly type: "thread.tool-overrides.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly toolOverrides: Wire49;
    }
  | {
      readonly type: "thread.team.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly teamMembers: Wire51;
      readonly teamMode?: Wire52;
      readonly teamMaxTurns?: Wire53;
    }
  | {
      readonly type: "thread.pin.reorder";
      readonly commandId: string;
      readonly threadId: string;
      readonly orderKey: string;
    }
  | {
      readonly type: "thread.active.reorder";
      readonly commandId: string;
      readonly threadId: string;
      readonly orderKey: string;
    }
  | {
      readonly type: "thread.visit";
      readonly commandId: string;
      readonly threadId: string;
      readonly visitedAt: string;
      readonly opened?: Wire8;
      readonly searchQuery?: string | undefined;
    }
  | { readonly type: "thread.mark-unread"; readonly commandId: string; readonly threadId: string }
  | {
      readonly type: "thread.metadata.update";
      readonly commandId: string;
      readonly threadId: string;
      readonly title?: Wire10;
      readonly regenerateTitle?: Wire8;
      readonly branch?: string | null | undefined;
      readonly worktreePath?: string | null | undefined;
      readonly expectedWorktreePath?: string | null | undefined;
      readonly expectedBranch?: string | null | undefined;
      readonly continuation?:
        | { readonly messageId: string; readonly resumeRunId: string }
        | undefined;
      readonly expectedEmpty?: Wire8;
      readonly limitRecovery?:
        | {
            readonly runId: string;
            readonly resetAt: string;
            readonly autoResume?: Wire8;
            readonly snooze?: Wire8;
          }
        | null
        | undefined;
      readonly linkedPullRequest?: Wire16 | null | undefined;
    }
  | {
      readonly type: "thread.pull-request.link";
      readonly commandId: string;
      readonly threadId: string;
      readonly host: string;
      readonly repository: string;
      readonly number: number;
      readonly url: string;
      readonly source: Wire18;
      readonly repositoryWebUrl?: Wire10;
    }
  | {
      readonly type: "thread.pull-request.unlink";
      readonly commandId: string;
      readonly threadId: string;
      readonly host: string;
      readonly repository: string;
      readonly number: number;
    }
  | {
      readonly type: "thread.pull-request-link.sync";
      readonly commandId: string;
      readonly threadId: string;
      readonly host: string;
      readonly repository: string;
      readonly number: number;
      readonly url?: Wire10;
      readonly snapshot: Wire19;
      readonly stack: Wire22 | null;
    }
  | {
      readonly type: "thread.issue.link";
      readonly commandId: string;
      readonly threadId: string;
      readonly tracker: string;
      readonly host: string;
      readonly scope: string;
      readonly key: string;
      readonly projectId: string;
      readonly url: string;
      readonly displayKey: string;
      readonly title: string;
      readonly source: Wire26;
    }
  | {
      readonly type: "thread.issue.unlink";
      readonly commandId: string;
      readonly threadId: string;
      readonly tracker: string;
      readonly host: string;
      readonly scope: string;
      readonly key: string;
    }
  | {
      readonly type: "thread.pull-request.watch";
      readonly commandId: string;
      readonly threadId: string;
      readonly host: string;
      readonly repository: string;
      readonly number: number;
      readonly watching: boolean;
      readonly until?: "checks" | "merged" | undefined;
      readonly checksPending?: Wire8;
      readonly expectedEndedWatch?: string | null | undefined;
      readonly link?:
        | { readonly url: string; readonly source: Wire18; readonly repositoryWebUrl?: Wire10 }
        | undefined;
    }
  | {
      readonly type: "thread.pull-request.sync";
      readonly commandId: string;
      readonly threadId: string;
      readonly projectId: string;
      readonly snapshotSequence: number;
      readonly expected: {
        readonly workspaceRoot: string;
        readonly branch: string | null;
        readonly worktreePath: string | null;
        readonly linkedPullRequest: Wire16 | null;
        readonly branchPullRequest: Wire16 | null;
      };
      readonly branchPullRequest: Wire16 | null;
      readonly linkedPullRequest?: Wire16 | undefined;
    }
  | {
      readonly type: "thread.title.regeneration.complete";
      readonly commandId: string;
      readonly threadId: string;
      readonly requestId: string;
      readonly title?: Wire10;
      readonly outcome?: { readonly status: Wire57; readonly message?: Wire24 } | undefined;
    }
  | {
      readonly type: "thread.runtime-mode.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly runtimeMode: Wire14;
    }
  | {
      readonly type: "thread.interaction-mode.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly interactionMode: Wire15;
    }
  | {
      readonly type: "thread.model-selection.set";
      readonly commandId: string;
      readonly threadId: string;
      readonly modelSelection: Wire5;
    }
  | {
      readonly type: "provider-session.detach";
      readonly commandId: string;
      readonly threadId: string;
      readonly providerSessionId: string;
      readonly reason?: Wire24;
    }
  | {
      readonly type: "message.dispatch";
      readonly notification?: Wire82;
      readonly guestMessageId?: Wire10;
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly scheduledTaskId?: Wire10;
      readonly senderThreadId?: Wire10;
      readonly linkedSender?: Wire87;
      readonly idleCompaction?: Wire88;
      readonly freshContext?: Wire8;
      readonly outputSchema?: { readonly [x: string]: Json } | undefined;
      readonly commandId: string;
      readonly threadId: string;
      readonly messageId: string;
      readonly text: string;
      readonly context?: Wire89;
      readonly attachments: globalThis.ReadonlyArray<Wire60>;
      readonly titleSeed?: Wire10;
      readonly modelSelection?: Wire70;
      readonly sourcePlanRef?: { readonly threadId: string; readonly planId: string } | undefined;
      readonly restartContinuationOfRunId?: Wire10;
      readonly usageLimitContinuationOfRunId?: Wire10;
      readonly manualContinuationOfRunId?: Wire10;
      readonly steerFollowUpOfRunId?: Wire10;
      readonly steerFollowUpAfterRunOrdinal?: Wire21;
      readonly usageLimitRecoveryRequestId?: Wire10;
      readonly deliveryIntent?: "auto" | "steer" | "restart" | undefined;
      readonly explicitQueue?: true | undefined;
      readonly delegatedCompletion?:
        | {
            readonly parentRunId: string;
            readonly generation: number;
            readonly taskIds: globalThis.ReadonlyArray<string>;
          }
        | undefined;
      readonly dispatchMode:
        | { readonly type: "defer_start"; readonly workspaceStrategy?: Wire65 }
        | { readonly type: "steer_active"; readonly targetRunId: string }
        | { readonly type: "restart_active"; readonly targetRunId: string }
        | { readonly type: "queue_after_active" }
        | { readonly type: "start_immediately" };
    }
  | {
      readonly type: "prepared-run.release";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
    }
  | {
      readonly type: "notification.delivery.accept";
      readonly commandId: string;
      readonly threadId: string;
      readonly messageId: string;
    }
  | {
      readonly type: "prepared-run.progress";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly phase: "worktree" | "setup";
    }
  | {
      readonly type: "prepared-run.fail";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly failure: Wire131;
    }
  | {
      readonly type: "prepared-run.retry";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
    }
  | {
      readonly type: "subagent.stop";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly subagentId: string;
    }
  | {
      readonly type: "run.interrupt";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly reason?: Wire24;
      readonly stoppedBy?: Wire58;
      readonly holdQueue?: Wire8;
    }
  | {
      readonly type: "queued-message.promote-to-steer";
      readonly commandId: string;
      readonly threadId: string;
      readonly queuedRunId: string;
      readonly targetRunId: string;
      readonly unattended?: Wire8;
    }
  | { readonly type: "queue.resume"; readonly commandId: string; readonly threadId: string }
  | {
      readonly type: "queued-run.start";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
    }
  | {
      readonly type: "queued-run.reorder";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly beforeRunId: string | null;
    }
  | {
      readonly type: "queued-run.cancel";
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
    }
  | {
      readonly type: "queued-run.edit";
      readonly modelSelection?: Wire70;
      readonly context?: Wire89;
      readonly commandId: string;
      readonly threadId: string;
      readonly runId: string;
      readonly text: string;
      readonly attachments?: globalThis.ReadonlyArray<Wire60> | undefined;
    }
  | {
      readonly type: "runtime-request.respond";
      readonly commandId: string;
      readonly threadId: string;
      readonly requestId: string;
      readonly decision?: Wire78;
      readonly feedback?: Wire24;
      readonly answers?: Wire80;
      readonly modelSelection?: Wire70;
      readonly attachmentsByQuestionId?: Wire118 | undefined;
      readonly createdBy?: Wire12 | undefined;
      readonly creationSource?: Wire13 | undefined;
      readonly answeredBy?: Wire58;
    }
  | {
      readonly type: "thread.user-input.dismiss";
      readonly commandId: string;
      readonly threadId: string;
      readonly requestId: string;
    }
  | {
      readonly type: "checkpoint.rollback";
      readonly restoreFiles?: Wire8;
      readonly commandId: string;
      readonly threadId: string;
      readonly scopeId: string;
      readonly checkpointId: string;
    }
  | {
      readonly type: "thread.fork";
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly commandId: string;
      readonly sourceThreadId: string;
      readonly targetThreadId: string;
      readonly sourcePoint: Wire146;
      readonly title?: Wire10;
      readonly sideChat?: Wire8;
      readonly createdAt?: Wire64;
    }
  | {
      readonly type: "thread.merge_back";
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly commandId: string;
      readonly sourceThreadId: string;
      readonly targetThreadId: string;
      readonly sourcePoint: Wire146;
      readonly createdAt?: Wire64;
    }
  | {
      readonly type: "delegated_task.request";
      readonly createdBy: Wire12;
      readonly creationSource: Wire13;
      readonly commandId: string;
      readonly parentThreadId: string;
      readonly parentRunId: string;
      readonly parentNodeId: string;
      readonly task: string;
      readonly title?: Wire10;
      readonly modelSelection: Wire5;
      readonly runtimeMode: Wire14;
      readonly interactionMode: Wire15;
      readonly workspaceStrategy?: Wire65;
      readonly completionWake?: "always" | "settled_only" | undefined;
      readonly createdAt?: Wire64;
    }
  | {
      readonly type: "delegated_task.wake-policy";
      readonly commandId: string;
      readonly parentThreadId: string;
      readonly taskId: string;
      readonly completionWake: "always" | "settled_only";
    }
  | {
      readonly type: "delegated_task.completion-delivery.acknowledge";
      readonly commandId: string;
      readonly parentThreadId: string;
      readonly taskId: string;
      readonly observedByRunId: string | null;
    }
  | {
      readonly type: "delegated_task.completion-delivery.dispose";
      readonly commandId: string;
      readonly parentThreadId: string;
      readonly taskId: string;
    }
  | {
      readonly type: "thread.created.record";
      readonly commandId: string;
      readonly parentThreadId: string;
      readonly parentRunId: string;
      readonly parentNodeId: string;
      readonly targetThreadId: string;
      readonly targetRunId: string | null;
    }
  | {
      readonly type: "provider.switch";
      readonly commandId: string;
      readonly threadId: string;
      readonly modelSelection: Wire5;
    };

export type DispatchResult = { readonly sequence: number };

export type ServerSettings = {
  readonly favorites?: Wire147 | null | undefined;
  readonly providerModelPreferences?: Wire148 | null | undefined;
  readonly worktreeCleanup?: Wire149 | undefined;
  readonly storageCleanup?:
    | {
        readonly worktreeKeepWhen?: Wire150;
        readonly worktreeAfterDays?: Wire155;
        readonly worktreeSettledAfterDays?: Wire153;
        readonly worktreeOnMerge?: Wire8;
        readonly worktreeOnDelete?: Wire8;
        readonly worktreeUnchanged?: Wire8;
        readonly browserArtifactsAfterDays?: Wire155;
        readonly logsAfterDays?: Wire155;
      }
    | undefined;
  readonly worktreesDirectory?: Wire24;
  readonly fastWorktreeCheckout?: Wire8;
  readonly deleteOldToolCalls?: Wire8;
  readonly previousWorktreesDirectories?: globalThis.ReadonlyArray<string> | undefined;
  readonly responseStreamingMode?: Wire156 | undefined;
  readonly agentFeedback?: { readonly mode?: Wire157 } | undefined;
  readonly telemetryTier?: Wire143;
  readonly telemetryTierUpdatedAt?: string;
  readonly enableProviderUpdateChecks?: Wire8;
  readonly autoUpdateProviders?: Wire8;
  readonly continueThreadsAfterServerUpdate?: Wire8;
  readonly keepAwakeWhileAgentsWork?: Wire8;
  readonly requireConnectDeviceApproval?: Wire8;
  readonly enableAgentBrowserAccess?: Wire8;
  readonly enablePreviewTunnel?: Wire8;
  readonly cloudSpeechCredentials?:
    | {
        readonly openai?: Wire158;
        readonly xai?: Wire158;
        readonly openrouter?: Wire158;
        readonly elevenlabs?: Wire158;
      }
    | undefined;
  readonly speechModelId?: Wire24;
  readonly speechAcceleration?: Wire161 | undefined;
  readonly speechModelUnloadTimeout?: Wire162 | undefined;
  readonly speechProjectCustomWords?: Wire163 | undefined;
  readonly speechPostProcessingModelSelection?: Wire5 | null | undefined;
  readonly projectAgentBrowserAccessOverrides?: { readonly [x: string]: boolean } | undefined;
  readonly defaultAutoPull?: Wire8;
  readonly defaultProjectScripts?: globalThis.ReadonlyArray<Wire9> | undefined;
  readonly projectScriptOverrides?:
    | { readonly [x: string]: globalThis.ReadonlyArray<Wire9> | null }
    | undefined;
  readonly projectAutoPullOverrides?: { readonly [x: string]: boolean } | undefined;
  readonly defaultModelSelection?: Wire5 | null | undefined;
  readonly fallbackModelSelection?: Wire5 | null | undefined;
  readonly defaultRuntimeMode?: Wire14 | undefined;
  readonly projectSettingsOverrides?:
    | {
        readonly [x: string]: {
          readonly worktreeCleanup?: Wire149;
          readonly defaultModelSelection?: Wire164;
          readonly defaultRuntimeMode?: Wire14;
          readonly defaultThreadEnvMode?: Wire7;
          readonly newWorktreesStartFromOrigin?: boolean;
          readonly worktreeSubmodules?: unknown;
          readonly defaultAutoPull?: boolean;
          readonly defaultProjectScripts?: Wire165;
          readonly enableAgentBrowserAccess?: boolean;
          readonly enableAgentDeviceAccess?: boolean;
          readonly textGenerationModelSelection?: Wire5;
          readonly threadTitleInstructions?: string;
          readonly sourceControlWriterModelSelection?: Wire166;
          readonly reviewGuideModelSelection?: Wire167;
          readonly reviewGuideInstructions?: string;
          readonly sourceControlWritingStyle?: Wire168;
          readonly removeAgentCreditsOnMerge?: boolean;
          readonly branchNamingMode?: Wire171;
          readonly branchNamePrefix?: string;
          readonly branchNameInstructions?: string;
          readonly pullRequestMergeMethod?: Wire172;
          readonly sidebarAutoSettleOnMerge?: boolean;
          readonly sidebarAutoSettleAfterDays?: Wire174;
          readonly sidebarAutoSettleKeepPullRequests?: boolean;
          readonly continueThreadsAfterServerUpdate?: boolean;
          readonly responseStreamingMode?: Wire156;
          readonly speechProjectCustomWords?: Wire163;
          readonly providerInstances?: Wire175;
          readonly mcpServers?: unknown;
          readonly disabledSkills?: unknown;
        } & { readonly [x: string]: unknown };
      }
    | undefined;
  readonly projectSettingsFolded?: Wire8;
  readonly providerDisplayNamesMigrated?: Wire8;
  readonly preferExternalBrowser?: Wire8;
  readonly enableAgentDeviceAccess?: Wire8;
  readonly enableDeviceSupport?: Wire8;
  readonly deviceOnboardingCompleted?: Wire8;
  readonly githubStarPromptDismissed?: Wire8;
  readonly deviceHosts?: Wire176 | undefined;
  readonly easDeviceHosts?: Wire177 | undefined;
  readonly simlockDeviceHosts?: Wire178 | undefined;
  readonly sidebarAutoSettleAfterDays?: number | null | undefined;
  readonly compactIdleThreads?: Wire179 | undefined;
  readonly idleCompaction?: Wire180;
  readonly snoozeLimitedThreads?: Wire8;
  readonly autoResumeLimitedThreads?: Wire8;
  readonly snoozePresets?: globalThis.ReadonlyArray<Wire181> | undefined;
  readonly hiddenThreadTags?: globalThis.ReadonlyArray<unknown> | undefined;
  readonly hideTaggedThreads?: Wire8;
  readonly guestSharingEnabled?: Wire8;
  readonly threadGroupsEnabled?: Wire8;
  readonly syncSettingsEnabled?: Wire8;
  readonly syncedSettings?: Wire182 | undefined;
  readonly settingsSyncLocal?:
    | {
        readonly participated?: true;
        readonly overrides?: globalThis.ReadonlyArray<string> | undefined;
      }
    | undefined;
  readonly workflowsEnabled?: Wire8;
  readonly workflowSkippedRunsKept?: number | undefined;
  readonly promptSuggestionsEnabled?: Wire8;
  readonly backgroundCompactionEnabled?: Wire8;
  readonly eagerMcpServers?: globalThis.ReadonlyArray<string> | undefined;
  readonly dismissedMcpSignIns?: globalThis.ReadonlyArray<string> | undefined;
  readonly disabledAgentMcpServers?: globalThis.ReadonlyArray<string> | undefined;
  readonly sidebarAutoSettleKeepPullRequests?: Wire8;
  readonly sidebarAutoSettleOnMerge?: Wire8;
  readonly backgroundActivity?:
    | {
        readonly schemaVersion?: 1 | undefined;
        readonly profile?: Wire183 | undefined;
        readonly baseProfile?: Wire184;
        readonly overrides?: Wire185 | undefined;
      }
    | undefined;
  readonly automaticGitFetchInterval?: Wire186;
  readonly providerHealthRefreshInterval?: Wire186;
  readonly backgroundActivityProfile?: Wire184 | undefined;
  readonly defaultTheme?: string | undefined;
  readonly defaultThemeSetAt?: string | undefined;
  readonly defaultAppearance?: Wire187 | undefined;
  readonly defaultAppearanceSetAt?: string | undefined;
  readonly defaultSidebarRowLayout?:
    | { readonly [x: string]: globalThis.ReadonlyArray<string> }
    | undefined;
  readonly defaultSidebarRowLayoutSetAt?: string | undefined;
  readonly environmentIcon?: Wire143;
  readonly environmentName?: Wire24;
  readonly defaultThreadEnvMode?: unknown;
  readonly newWorktreesStartFromOrigin?: Wire8;
  readonly worktreeSubmodules?: Wire143;
  readonly addProjectBaseDirectory?: Wire24;
  readonly ghqCloneLayout?: Wire8;
  readonly textGenerationModelSelection?: Wire5 | undefined;
  readonly threadTitleInstructions?: Wire24;
  readonly branchNamingMode?: Wire171 | undefined;
  readonly branchNamePrefix?: Wire24;
  readonly branchNameInstructions?: Wire24;
  readonly removeAgentCreditsOnMerge?: Wire8;
  readonly sourceControlWritingStyle?: Wire168 | undefined;
  readonly sourceControlWriterModelSelection?: Wire5 | null | undefined;
  readonly reviewGuidesEnabled?: Wire8;
  readonly reviewGuideModelSelection?: Wire5 | null | undefined;
  readonly reviewGuideInstructions?: Wire24;
  readonly pullRequestMergeMethod?: Wire173 | null | undefined;
  readonly providerInstances?: { readonly [x: string]: Wire188 } | undefined;
  readonly observability?:
    | {
        readonly otlpTracesUrl?: Wire24;
        readonly otlpMetricsUrl?: Wire24;
        readonly otlpLogsUrl?: Wire24;
      }
    | undefined;
  readonly sourceControlHosts?: { readonly [x: string]: Wire189 } | undefined;
  readonly offeredSourceControlProviders?: { readonly [x: string]: boolean } | undefined;
  readonly usageLimitSources?: { readonly [x: string]: Wire190 } | undefined;
  readonly textGenerators?: { readonly [x: string]: Wire191 } | undefined;
  readonly secretProviders?:
    | {
        readonly [x: string]: {
          readonly kind: string;
          readonly label: string;
          readonly config?: unknown;
        };
      }
    | undefined;
  readonly usageHistoryRetentionDays?: Wire192 | undefined;
  readonly usagePriceOverrides?: { readonly [x: string]: Wire193 } | undefined;
  readonly usageModelAliases?: { readonly [x: string]: string } | undefined;
  readonly usageModelFilter?: unknown;
  readonly mcpServers?: { readonly [x: string]: Wire194 } | undefined;
  readonly codexMcpToolApprovals?: globalThis.ReadonlyArray<Wire197> | undefined;
  readonly disabledSkills?: Wire198 | undefined;
};

export type ServerSettingsPatch = {
  readonly rememberCodexMcpToolApproval?: Wire197;
  readonly revokeCodexMcpToolApprovals?: globalThis.ReadonlyArray<Wire197>;
  readonly setModelFavorites?: globalThis.ReadonlyArray<{
    readonly provider: string;
    readonly model: string;
    readonly favorite: boolean;
  }>;
  readonly setModelsHidden?: globalThis.ReadonlyArray<{
    readonly provider: string;
    readonly model: string;
    readonly hidden: boolean;
  }>;
  readonly setProviderModelOrder?: {
    readonly provider: string;
    readonly modelOrder: globalThis.ReadonlyArray<string>;
  };
  readonly favorites?: Wire147;
  readonly providerModelPreferences?: Wire148;
  readonly migrateModelPreferences?: {
    readonly favorites?: Wire147;
    readonly providerModelPreferences?: Wire148;
  };
  readonly worktreeCleanup?:
    | { readonly mode: "off" }
    | {
        readonly mode: "custom";
        readonly rules: {
          readonly worktreeKeepWhen?: Wire151;
          readonly worktreeAfterDays?: Wire152;
          readonly worktreeSettledAfterDays?: Wire154;
          readonly worktreeOnMerge?: boolean;
          readonly worktreeOnDelete?: boolean;
          readonly worktreeUnchanged?: boolean;
        };
      }
    | null;
  readonly storageCleanup?: {
    readonly worktreeKeepWhen?: Wire151;
    readonly worktreeAfterDays?: Wire152;
    readonly worktreeSettledAfterDays?: Wire154;
    readonly worktreeOnMerge?: boolean;
    readonly worktreeOnDelete?: boolean;
    readonly worktreeUnchanged?: boolean;
    readonly browserArtifactsAfterDays?: Wire152;
    readonly logsAfterDays?: Wire152;
  };
  readonly worktreesDirectory?: string;
  readonly fastWorktreeCheckout?: boolean;
  readonly deleteOldToolCalls?: boolean;
  readonly responseStreamingMode?: Wire156;
  readonly agentFeedback?: { readonly mode: Wire157 };
  readonly telemetryTier?: "off" | "minimal" | "full";
  readonly telemetryTierUpdatedAt?: string;
  readonly enableProviderUpdateChecks?: boolean;
  readonly autoUpdateProviders?: boolean;
  readonly continueThreadsAfterServerUpdate?: boolean;
  readonly keepAwakeWhileAgentsWork?: boolean;
  readonly requireConnectDeviceApproval?: boolean;
  readonly enableAgentBrowserAccess?: boolean;
  readonly enablePreviewTunnel?: boolean;
  readonly cloudSpeechCredentials?: {
    readonly openai?: Wire159;
    readonly xai?: Wire159;
    readonly openrouter?: Wire159;
    readonly elevenlabs?: Wire159;
  };
  readonly speechModelId?: string;
  readonly speechAcceleration?: Wire161;
  readonly speechModelUnloadTimeout?: Wire162;
  readonly speechProjectCustomWords?: Wire199;
  readonly speechPostProcessingModelSelection?: Wire5 | null;
  readonly projectAgentBrowserAccessOverrides?: { readonly [x: string]: boolean | null };
  readonly defaultAutoPull?: boolean;
  readonly defaultProjectScripts?: globalThis.ReadonlyArray<Wire9>;
  readonly projectScriptOverrides?: {
    readonly [x: string]: globalThis.ReadonlyArray<Wire9> | null;
  };
  readonly projectAutoPullOverrides?: { readonly [x: string]: boolean | null };
  readonly defaultModelSelection?: Wire5 | null;
  readonly defaultRuntimeMode?: Wire14;
  readonly fallbackModelSelection?: Wire5 | null;
  readonly projectSettingsOverrides?: {
    readonly [x: string]:
      | ({
          readonly worktreeCleanup?: Wire149;
          readonly defaultModelSelection?: Wire164;
          readonly defaultRuntimeMode?: Wire14;
          readonly defaultThreadEnvMode?: Wire7;
          readonly newWorktreesStartFromOrigin?: boolean;
          readonly worktreeSubmodules?: unknown;
          readonly defaultAutoPull?: boolean;
          readonly defaultProjectScripts?: Wire165;
          readonly enableAgentBrowserAccess?: boolean;
          readonly enableAgentDeviceAccess?: boolean;
          readonly textGenerationModelSelection?: Wire5;
          readonly threadTitleInstructions?: string;
          readonly sourceControlWriterModelSelection?: Wire166;
          readonly reviewGuideModelSelection?: Wire167;
          readonly reviewGuideInstructions?: string;
          readonly sourceControlWritingStyle?: Wire169;
          readonly removeAgentCreditsOnMerge?: boolean;
          readonly branchNamingMode?: Wire171;
          readonly branchNamePrefix?: string;
          readonly branchNameInstructions?: string;
          readonly pullRequestMergeMethod?: Wire172;
          readonly sidebarAutoSettleOnMerge?: boolean;
          readonly sidebarAutoSettleAfterDays?: Wire174;
          readonly sidebarAutoSettleKeepPullRequests?: boolean;
          readonly continueThreadsAfterServerUpdate?: boolean;
          readonly responseStreamingMode?: Wire156;
          readonly speechProjectCustomWords?: Wire199;
          readonly providerInstances?: Wire175;
          readonly mcpServers?: unknown;
          readonly disabledSkills?: unknown;
        } & { readonly [x: string]: unknown })
      | null;
  };
  readonly preferExternalBrowser?: boolean;
  readonly enableAgentDeviceAccess?: boolean;
  readonly enableDeviceSupport?: boolean;
  readonly deviceOnboardingCompleted?: boolean;
  readonly githubStarPromptDismissed?: boolean;
  readonly deviceHosts?: Wire176;
  readonly easDeviceHosts?: Wire177;
  readonly simlockDeviceHosts?: Wire178;
  readonly sidebarAutoSettleAfterDays?: number | null;
  readonly compactIdleThreads?: Wire179;
  readonly idleCompaction?: Wire180;
  readonly sidebarAutoSettleKeepPullRequests?: boolean;
  readonly sidebarAutoSettleOnMerge?: boolean;
  readonly autoResumeLimitedThreads?: boolean;
  readonly snoozeLimitedThreads?: boolean;
  readonly snoozePresets?: globalThis.ReadonlyArray<Wire181>;
  readonly hiddenThreadTags?: globalThis.ReadonlyArray<string>;
  readonly hideTaggedThreads?: boolean;
  readonly guestSharingEnabled?: boolean;
  readonly threadGroupsEnabled?: boolean;
  readonly syncSettingsEnabled?: boolean;
  readonly workflowsEnabled?: boolean;
  readonly workflowSkippedRunsKept?: number;
  readonly promptSuggestionsEnabled?: boolean;
  readonly backgroundCompactionEnabled?: boolean;
  readonly eagerMcpServers?: globalThis.ReadonlyArray<string>;
  readonly setMcpServerEager?: { readonly name: string; readonly eager: boolean };
  readonly dismissedMcpSignIns?: globalThis.ReadonlyArray<string>;
  readonly disabledAgentMcpServers?: globalThis.ReadonlyArray<string>;
  readonly setAgentMcpServerOff?: { readonly name: string; readonly off: boolean };
  readonly backgroundActivity?: {
    readonly schemaVersion?: 1;
    readonly profile?: Wire183;
    readonly baseProfile?: Wire184;
    readonly overrides?: Wire185;
  };
  readonly automaticGitFetchInterval?: number;
  readonly providerHealthRefreshInterval?: number;
  readonly backgroundActivityProfile?: Wire184;
  readonly defaultTheme?: string;
  readonly defaultThemeSetAt?: string;
  readonly defaultAppearance?: Wire187;
  readonly defaultAppearanceSetAt?: string;
  readonly defaultSidebarRowLayout?: { readonly [x: string]: globalThis.ReadonlyArray<string> };
  readonly defaultSidebarRowLayoutSetAt?: string;
  readonly environmentIcon?:
    | "server"
    | "cloud"
    | "linux"
    | "desktop"
    | "laptop"
    | "mac-mini"
    | "mac-studio"
    | null;
  readonly environmentName?: string;
  readonly defaultThreadEnvMode?: Wire7 | null;
  readonly newWorktreesStartFromOrigin?: boolean;
  readonly worktreeSubmodules?: "recursive" | "top-level" | "none" | null;
  readonly addProjectBaseDirectory?: string;
  readonly ghqCloneLayout?: boolean;
  readonly textGenerationModelSelection?: {
    readonly instanceId?: string;
    readonly model?: string;
    readonly options?: Wire6;
  };
  readonly threadTitleInstructions?: string;
  readonly branchNamingMode?: Wire171;
  readonly branchNamePrefix?: string;
  readonly branchNameInstructions?: string;
  readonly removeAgentCreditsOnMerge?: boolean;
  readonly sourceControlWritingStyle?: {
    readonly mode?: Wire170;
    readonly customInstructions?: string;
    readonly followChangeRequestTemplates?: boolean;
  };
  readonly sourceControlWriterModelSelection?: Wire5 | null;
  readonly reviewGuidesEnabled?: boolean;
  readonly reviewGuideModelSelection?: Wire5 | null;
  readonly reviewGuideInstructions?: string;
  readonly pullRequestMergeMethod?: Wire173 | null;
  readonly observability?: {
    readonly otlpTracesUrl?: string;
    readonly otlpMetricsUrl?: string;
    readonly otlpLogsUrl?: string;
  };
  readonly sourceControlHosts?: { readonly [x: string]: Wire189 };
  readonly offeredSourceControlProviders?: { readonly [x: string]: boolean };
  readonly providerInstances?: { readonly [x: string]: Wire188 };
  readonly usageLimitSources?: { readonly [x: string]: Wire190 | null };
  readonly textGenerators?: { readonly [x: string]: Wire191 | { readonly update: Wire191 } | null };
  readonly secretProviders?: {
    readonly [x: string]: {
      readonly kind: string;
      readonly label: string;
      readonly config?: unknown;
    } | null;
  };
  readonly usageHistoryRetentionDays?: Wire192;
  readonly usagePriceOverrides?: { readonly [x: string]: Wire193 | null };
  readonly usageModelAliases?: { readonly [x: string]: string | null };
  readonly mcpServers?: { readonly [x: string]: Wire194 | null };
  readonly removeProjectMcpServer?: { readonly projectId: string; readonly name: string };
  readonly setProjectMcpServer?: {
    readonly projectId: string;
    readonly name: string;
    readonly server: {
      readonly enabled?: Wire8;
      readonly transport?: Wire195;
      readonly eager?: boolean;
    };
  };
  readonly disabledSkills?: Wire198;
  readonly settingsSyncLocalOverrides?: { readonly [x: string]: boolean };
  readonly mergeSyncedSettings?: Wire182;
};
