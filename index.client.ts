import type { PluginClientContext } from "@getpaseo/plugin/client";

// Colors come from ayu-light.json in https://github.com/ayu-theme/vscode-ayu (605c9c8).
// Where ayu uses a translucent color for text or fills, the value here is that color
// painted over the surface it sits on, because Paseo measures contrast against it.
export default function contribute(client: PluginClientContext) {
  client.addTheme({
    id: "ayu-light",
    name: "Ayu Light",
    appearance: "light",
    colors: {
      background: "#fcfcfc", // editor.background
      foreground: "#5c6166", // editor.foreground #020a12a3 over editor.background
      raised: "#fafafa", // editorWidget.background
      control: "#ebeef0", // titleBar.activeBackground
      border: "#6b7d8f1f", // panel.border
      accent: "#f29718", // button.background, focusBorder, textLink.foreground
      mutedForeground: "#828e9f", // sideBarTitle.foreground #021a3c7a over sideBar.background
      ring: "#828e9f", // same as mutedForeground: Paseo also uses it for terminal bright black
      sidebar: "#f8f9fa", // sideBar.background
      sidebarHover: "#ebeef0", // modernTab.hoverBackground
      sidebarSelected: "#e4e7eb", // list.activeSelectionBackground #6b7d8f24 over sideBar.background
      surface3: "#e4e7ea", // button.secondaryBackground #021a3c18 over editor.background
      surface4: "#c0c6ce", // button.secondaryHoverBackground #021a3c3d over editor.background
    },
  });
  return () => {};
}
