/**
 * Resolves the player icon path for the selected theme.
 * @param player - Player identifier.
 * @param theme - Selected game theme.
 * @returns The corresponding icon path.
 */
export function getPlayerIcon(player: string, theme: string): string {
  const icon = player === "blue"
    ? "chess_pawn_blue_s.svg"
    : "chess_pawn_orange_s.svg";
  if (theme === "projects") return `/Memory/icons_bright/${icon}`;
  return `/Memory/icons/${player === "blue" ? "label.svg" : "labelOrange.svg"}`;
}