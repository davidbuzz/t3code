import { mSource, msg } from "gt-react";
import { UserIcon } from "lucide-react";

import type { MessageResolver } from "../../i18n/messages";

import type { ComposerBannerStackItem } from "./ComposerBannerStack";

/** Shown in one Team room member's own thread, where only that member reads the messages. */
export function peerChatBannerItem(
  roomTitle: string | null,
  resolve: MessageResolver = mSource,
): ComposerBannerStackItem {
  return {
    id: "team-peer-chat",
    variant: "info",
    icon: <UserIcon />,
    title: resolve(msg("This is a private chat with only ONE of the team")),
    description:
      roomTitle === null
        ? resolve(
            msg(
              "Click the team's title in the thread list on the left to return to the team chat.",
            ),
          )
        : resolve(
            msg`Click ${{ roomTitle }} in the thread list on the left to return to the team chat.`,
          ),
  };
}
