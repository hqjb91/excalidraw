import { CODES, KEYS } from "@excalidraw/common";

import { CaptureUpdateAction } from "@excalidraw/element";

import { gridIcon } from "../components/icons";

import { register } from "./register";

import type { AppState } from "../types";

export const actionToggleDebugOverlay = register({
  name: "toggleDebugOverlay",
  icon: gridIcon,
  keywords: ["debug", "overlay"],
  label: "labels.toggleDebugOverlay",
  viewMode: true,
  trackEvent: {
    category: "canvas",
    predicate: (appState) => appState.showDebugOverlay,
  },
  perform(elements, appState) {
    return {
      appState: {
        ...appState,
        showDebugOverlay: !this.checked!(appState),
      },
      captureUpdate: CaptureUpdateAction.EVENTUALLY,
    };
  },
  checked: (appState: AppState) => appState.showDebugOverlay,
  predicate: (element, appState, props) => {
    return props.showDebugOverlay === undefined;
  },
  keyTest: (event) =>
    event[KEYS.CTRL_OR_CMD] && event.code === CODES.PERIOD,
});
