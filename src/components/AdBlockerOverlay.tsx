"use client";

import { useState, useEffect, useCallback } from "react";
import { Shield, ShieldOff } from "lucide-react";

interface AdBlockerOverlayProps {
  enabled: boolean;
  onToggle: () => void;
  onBlocked?: () => void;
}

/**
 * Persistent ad blocker overlay that intercepts ALL clicks and right-clicks.
 * Blocks first-click popups from streaming embeds.
 * User can click through after dismissing, or toggle off.
 */
export default function AdBlockerOverlay({
  enabled,
  onToggle,
  onBlocked,
}: AdBlockerOverlayProps) {
  const [dismissed, setDismissed] = useState(false);
  const [blockedCount, setBlockedCount] = useState(0);

  // Reset when re-enabled or source changes
  useEffect(() => {
    if (enabled) {
      setDismissed(false);
      setBlockedCount(0);
    }
  }, [enabled]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!enabled || dismissed) return;
      e.preventDefault();
      e.preventDefault();
      e.stopPropagation();
      setBlockedCount((c) => c + 1);
      onBlocked?.();
    },
    [enabled, dismissed, onBlocked]
  );

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      if (!enabled || dismissed) return;
      e.preventDefault();
      setBlockedCount((c) => c + 1);
    },
    [enabled, dismissed]
  );

  if (!enabled || dismissed) return null;

  return (
    <div
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      className="absolute inset-0 z-30"
      style={{ cursor: "default" }}
    >
      {/* Full transparent click catcher */}
      <div className="absolute inset-0" />

      {/* Blocked counter */}
      {blockedCount > 0 && (
        <div className="absolute top-2 right-2 z-40 flex items-center gap-1.5 bg-green-500/20 backdrop-blur-sm rounded-full px-3 py-1">
          <Shield className="w-3 h-3 text-green-400" />
          <span className="text-[11px] text-green-400 font-semibold">
            {blockedCount} ad{blockedCount !== 1 ? "s" : ""} blocked
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            className="text-green-400/60 hover:text-green-400 ml-1 text-xs"
          >
            ×
          </button>
        </div>
      )}

      {/* Initial instruction */}
      {blockedCount === 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm rounded-xl px-4 py-2.5 flex items-center gap-2 pointer-events-none">
          <Shield className="w-4 h-4 text-green-400" />
          <span className="text-xs text-gray-300 font-medium">
            Ads blocked — click to interact with player
          </span>
        </div>
      )}
    </div>
  );
}
