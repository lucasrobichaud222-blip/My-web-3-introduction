"use client";
// The Useless Club room. Click/tap the floor to walk; click an object
// (or Tab to it and press Enter) to walk there and open it.
import { useMemo, useRef, useState } from "react";
import { COLS, ROWS, START_TILE } from "../config/roomGrid";
import { ROOM_DECOR } from "../config/roomDecor";
import { ROOM_OBJECTS } from "../config/roomObjects";
import { useWalker } from "../hooks/useWalker";
import { buildBlockedGrid } from "../lib/blockedTiles";
import { PanelShell } from "../panels/PanelShell";
import type { ClubRoomProps, RoomObject, Tile } from "../types";
import { Character } from "./Character";
import { RoomBackground } from "./RoomBackground";
import { RoomObjectButton } from "./RoomObjectButton";
import { WalkMarker } from "./WalkMarker";

export function ClubRoom(props: ClubRoomProps) {
  const blocked = useMemo(() => buildBlockedGrid([...ROOM_OBJECTS, ...ROOM_DECOR]), []);
  const walker = useWalker(blocked, START_TILE);
  const [target, setTarget] = useState<Tile | null>(null);
  const [openObject, setOpenObject] = useState<RoomObject | null>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  /** Floor click/tap: turn the pointer position into a tile and walk there. */
  function onFloorClick(e: React.MouseEvent) {
    const box = roomRef.current!.getBoundingClientRect();
    const tile = {
      x: Math.floor(((e.clientX - box.left) / box.width) * COLS),
      y: Math.floor(((e.clientY - box.top) / box.height) * ROWS),
    };
    if (walker.walkTo(tile, () => setTarget(null))) setTarget(tile);
  }

  /** Object click/Enter: walk next to it, face it, then open its panel. */
  function onObjectActivate(object: RoomObject, button: HTMLButtonElement) {
    openerRef.current = button;
    setTarget(object.standAt);
    walker.walkTo(object.standAt, () => {
      setTarget(null);
      walker.setFacing(object.face);
      setOpenObject(object);
    });
  }

  function closePanel() {
    setOpenObject(null);
    openerRef.current?.focus(); // give keyboard focus back to the object
  }

  return (
    <>
      <div
        ref={roomRef}
        onClick={onFloorClick}
        className="relative w-full cursor-pointer touch-manipulation select-none overflow-visible border-4 border-ink shadow-neon"
        style={{ aspectRatio: `${COLS} / ${ROWS}` }}
        aria-label="Useless Club room"
        role="group"
      >
        <RoomBackground />
        {ROOM_OBJECTS.map((object) => (
          <RoomObjectButton key={object.id} object={object} onActivate={(btn) => onObjectActivate(object, btn)} />
        ))}
        {target && <WalkMarker tile={target} />}
        {/* Faint scanlines for an old-monitor feel. */}
        <div aria-hidden className="uc-scanlines pointer-events-none absolute inset-0 z-[900]" />
        <Character pos={walker.pos} facing={walker.facing} walking={walker.walking} stepCount={walker.stepCount} />
      </div>

      {openObject && (
        <PanelShell title={openObject.name} onClose={closePanel}>
          <openObject.Panel data={props} onClose={closePanel} />
        </PanelShell>
      )}
    </>
  );
}
