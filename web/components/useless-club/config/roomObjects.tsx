// ALL clickable objects live in this one list.
// To add an object: draw its Art, write its Panel, add one entry here.
// Positions are in tiles (the room is 16 x 11, walls on the edges).
import { CountingMachineArt } from "../art/objects/CountingMachineArt";
import { FrontDeskArt } from "../art/objects/FrontDeskArt";
import { NoticeBoardArt } from "../art/objects/NoticeBoardArt";
import { CountingMachinePanel } from "../panels/CountingMachinePanel";
import { FrontDeskPanel } from "../panels/FrontDeskPanel";
import { NoticeBoardPanel } from "../panels/NoticeBoardPanel";
import type { RoomObject } from "../types";

export const ROOM_OBJECTS: RoomObject[] = [
  {
    id: "notice-board",
    name: "Notice Board",
    x: 3, y: 0, w: 3, h: 2, // hangs on the back wall
    blocks: false, // the wall already blocks it
    standAt: { x: 4, y: 2 },
    face: "up",
    Art: NoticeBoardArt,
    Panel: NoticeBoardPanel,
  },
  {
    id: "front-desk",
    name: "Front Desk",
    x: 10, y: 6, w: 3, h: 2,
    blocks: true,
    standAt: { x: 11, y: 8 },
    face: "up",
    Art: FrontDeskArt,
    Panel: FrontDeskPanel,
  },
  {
    id: "points-counter",
    name: "Points Counter",
    x: 12, y: 2, w: 2, h: 2,
    blocks: true,
    standAt: { x: 12, y: 4 },
    face: "up",
    Art: CountingMachineArt,
    Panel: CountingMachinePanel,
  },
];
