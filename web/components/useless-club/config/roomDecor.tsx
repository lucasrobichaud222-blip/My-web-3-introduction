// Decorations: drawn in the room but not clickable.
// "blocks: true" means the character walks around it.
import { BlockChain } from "../art/decor/BlockChain";
import { EntryPad } from "../art/decor/EntryPad";
import { FloorSeat } from "../art/decor/FloorSeat";
import { GamingChair } from "../art/decor/GamingChair";
import { HoloPad } from "../art/decor/HoloPad";
import { HoloProjector } from "../art/decor/HoloProjector";
import { LoungeBench } from "../art/decor/LoungeBench";
import { NeonPlant } from "../art/decor/NeonPlant";
import { NetworkMonitor } from "../art/decor/NetworkMonitor";
import { ValidatorRack } from "../art/decor/ValidatorRack";
import { WalletSign } from "../art/decor/WalletSign";
import { C } from "../art/palette";
import type { RoomDecor } from "../types";

export const ROOM_DECOR: RoomDecor[] = [
  // On the back wall
  { id: "wallet-sign", x: 1, y: 0, w: 2, h: 2, blocks: false, Art: WalletSign },
  { id: "network-monitor", x: 7, y: 0, w: 2, h: 2, blocks: false, Art: NetworkMonitor },
  { id: "block-chain", x: 10, y: 0, w: 4, h: 2, blocks: false, Art: BlockChain },
  // On the floor (flat things first so furniture is drawn on top)
  { id: "holo-pad", x: 4, y: 4, w: 5, h: 4, blocks: false, Art: HoloPad },
  { id: "entry-pad", x: 7, y: 9, w: 2, h: 1, blocks: false, Art: EntryPad },
  { id: "rack-1", x: 14, y: 2, w: 1, h: 2, blocks: true, Art: ValidatorRack },
  { id: "rack-2", x: 14, y: 4, w: 1, h: 2, blocks: true, Art: ValidatorRack },
  { id: "bench", x: 1, y: 4, w: 1, h: 3, blocks: true, Art: LoungeBench },
  { id: "projector", x: 6, y: 5, w: 1, h: 1, blocks: true, Art: HoloProjector },
  { id: "seat-purple", x: 5, y: 5, w: 1, h: 1, blocks: false, Art: () => <FloorSeat color={C.purple} /> },
  { id: "seat-green", x: 7, y: 5, w: 1, h: 1, blocks: false, Art: () => <FloorSeat color={C.green} /> },
  { id: "desk-chair", x: 11, y: 5, w: 1, h: 1, blocks: true, Art: GamingChair },
  { id: "plant-corner", x: 1, y: 2, w: 1, h: 1, blocks: true, Art: NeonPlant },
  { id: "plant-door", x: 14, y: 9, w: 1, h: 1, blocks: true, Art: NeonPlant },
  { id: "plant-bench", x: 1, y: 9, w: 1, h: 1, blocks: true, Art: NeonPlant },
];
