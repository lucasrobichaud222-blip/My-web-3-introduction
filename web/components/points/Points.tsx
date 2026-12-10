"use client"; // the points page: connect, then see my points

import Link from "next/link";
import { Fragment } from "react";
import { ConnectButton } from "@/components/ConnectButton";
import { PixelButton } from "@/components/useless-club/ui/PixelButton";
import { PointsPanel } from "./PointsPanel";

export function Points() {
  return (
    <div className="uc-grid-bg flex-1">
      <main className="mx-auto flex max-w-xl flex-col gap-4 p-3 text-frost sm:p-6">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="uc-grad-text font-title text-base sm:text-2xl">Lebanon Points</h1>
          <span className="border-2 border-sol-green bg-void px-2 font-title text-[9px] leading-6 text-sol-green">
            DEVNET
          </span>
        </header>
        <div className="flex flex-col gap-4 text-center">
          <ConnectButton Button={PixelButton}>
            {(address, onDisconnect) => (
              <Fragment key={address}>
                <PointsPanel address={address} />
                <PixelButton onClick={onDisconnect}>Disconnect</PixelButton>
              </Fragment>
            )}
          </ConnectButton>
          <Link href="/club" className="underline">Back to the pixel room</Link>
        </div>
      </main>
    </div>
  );
}
