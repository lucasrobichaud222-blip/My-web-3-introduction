"use client";
// Preview page: the room filled with fake data, plus a "disconnected" screen.
import { useState } from "react";
import { ClubRoom } from "../room/ClubRoom";
import { PixelButton } from "../ui/PixelButton";
import type { Note } from "../types";
import { DemoControls, type DemoState } from "./DemoControls";
import { FAKE_ADDRESS, FAKE_BALANCE, FAKE_NOTES } from "./fakeData";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function ClubRoomDemo() {
  const [notes, setNotes] = useState<Note[]>(FAKE_NOTES);
  const [connected, setConnected] = useState(true);
  const [demo, setDemo] = useState<DemoState>({ notes: "normal", balanceLoading: false, postFails: false });

  async function onPostNote(text: string) {
    await wait(900); // pretend we're sending a transaction
    if (demo.postFails) throw new Error("Transaction failed: devnet is having a nap. Your text is still here.");
    setNotes((n) => [...n, { id: crypto.randomUUID(), author: FAKE_ADDRESS, text, time: new Date() }]);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-4 p-3 text-frost sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="uc-grad-text font-title text-base sm:text-2xl">Useless Club</h1>
        <span className="flex items-center gap-2 border-2 border-sol-green bg-void px-2 font-title text-[9px] leading-6 text-sol-green">
          <span aria-hidden className="uc-blink inline-block h-2 w-2 bg-sol-green" /> DEVNET
        </span>
      </header>

      {connected ? (
        <>
          <ClubRoom
            notes={demo.notes === "empty" ? [] : notes}
            notesLoading={demo.notes === "loading"}
            notesError={demo.notes === "error" ? "Couldn't load the board. Check your connection." : null}
            onPostNote={onPostNote}
            address={FAKE_ADDRESS}
            balance={demo.balanceLoading ? null : FAKE_BALANCE}
            onDisconnect={() => setConnected(false)}
          />
          <p className="font-pixel text-xl text-frost/70">
            Click or tap the floor to walk. Click the <span className="text-sol-green">notice board</span> or the <span className="text-sol-green">front desk</span>. Keyboard: Tab, Enter, Escape.
          </p>
          <DemoControls state={demo} onChange={setDemo} />
        </>
      ) : (
        <div className="flex flex-col items-center gap-4 border-4 border-ink bg-deck p-8 text-center shadow-hard">
          <p className="uc-grad-text font-title text-xs">You left the club</p>
          <p className="font-pixel text-xl">(In the real app, this is where the wallet connect screen goes.)</p>
          <PixelButton tone="cyan" onClick={() => setConnected(true)}>Come back in</PixelButton>
        </div>
      )}
    </main>
  );
}
