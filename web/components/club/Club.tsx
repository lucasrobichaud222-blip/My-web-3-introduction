"use client"; // connects the pixel room to the real wallet and devnet

import type { Address } from "@solana/kit";
import { useClient, useRequest } from "@solana/react";
import { getAddMemoInstruction } from "@solana-program/memo";
import Link from "next/link";
import { Fragment, useCallback, useMemo } from "react";
import type { AppClient } from "@/app/providers";
import { ConnectButton } from "@/components/ConnectButton";
import { AwardPoints } from "@/components/points/AwardPoints";
import { Leaderboard } from "@/components/points/Leaderboard";
import { SendPoints } from "@/components/points/SendPoints";
import { useLeaderboard } from "@/components/points/useLeaderboard";
import { usePoints } from "@/components/points/usePoints";
import { ClubRoom } from "@/components/useless-club/room/ClubRoom";
import { PixelButton } from "@/components/useless-club/ui/PixelButton";
import { GUESTS, POINTS_SYMBOL } from "@/lib/config";
import { explainSendError } from "@/lib/send-error";
import { MEMO_TAG, readWall } from "@/lib/wall";

function ConnectedRoom({ address, onDisconnect }: { address: Address; onDisconnect: () => void }) {
  const client = useClient<AppClient>();

  const balanceRequest = useMemo(
    () => client.rpc.getBalance(address, { commitment: "confirmed" }),
    [client, address],
  );
  const balance = useRequest(balanceRequest);

  const loadWall = useCallback(
    (signal: AbortSignal) => readWall(client.rpc, GUESTS, signal),
    [client],
  );
  const wall = useRequest(loadWall);
  const points = usePoints(address);
  const board = useLeaderboard();
  // After points change, refresh my number and the ranking.
  const refreshPoints = () => {
    points.refresh();
    board.refresh();
  };

  async function postNote(text: string) {
    try {
      await client.sendTransaction([
        getAddMemoInstruction({ memo: MEMO_TAG + text, signers: [client.payer] }),
      ]);
    } catch (error) {
      throw new Error(explainSendError(error)); // the room shows this message
    }
    balance.refresh();
    wall.refresh();
  }

  return (
    <>
      <ClubRoom
        address={address}
        balance={balance.data ? Number(balance.data.value) / 1e9 : null}
        notes={wall.data ?? []}
        notesLoading={!wall.data && !wall.error}
        notesError={!wall.data && wall.error ? "Couldn't load the board. Reload the page to retry." : null}
        onPostNote={postNote}
        onDisconnect={onDisconnect}
        points={points.points}
        pointsSymbol={POINTS_SYMBOL}
        leaderboardSlot={<Leaderboard entries={board.entries} failed={board.failed} me={address} />}
        awardPointsSlot={<AwardPoints address={address} onAwarded={refreshPoints} />}
        sendPointsSlot={
          points.points !== null && (
            <SendPoints address={address} balance={points.points} onSent={refreshPoints} />
          )
        }
      />
      <p className="font-pixel text-xl text-frost/70">
        Click or tap the floor to walk. Click the <span className="text-sol-green">notice board</span> or
        the <span className="text-sol-green">front desk</span>. Keyboard: Tab, Enter, Escape.
      </p>
    </>
  );
}

export function Club() {
  return (
    <div className="uc-grid-bg flex-1">
      <main className="mx-auto flex max-w-4xl flex-col gap-4 p-3 text-frost sm:p-6">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="uc-grad-text font-title text-base sm:text-2xl">Useless Club</h1>
          <div className="flex items-center gap-3">
            <Link href="/points" className="underline">My points</Link>
            <span className="border-2 border-sol-green bg-void px-2 font-title text-[9px] leading-6 text-sol-green">
              DEVNET
            </span>
          </div>
        </header>
        <div className="flex flex-col gap-4 text-center">
          <ConnectButton Button={PixelButton}>
            {(address, onDisconnect) => (
              <Fragment key={address}>
                <ConnectedRoom address={address} onDisconnect={onDisconnect} />
              </Fragment>
            )}
          </ConnectButton>
        </div>
      </main>
    </div>
  );
}
