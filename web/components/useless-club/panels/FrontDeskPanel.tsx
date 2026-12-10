// Front desk: who you are, your devnet balance, and a way out.
import { shortAddress } from "../lib/format";
import { PixelButton } from "../ui/PixelButton";
import type { PanelProps } from "../types";

export function FrontDeskPanel({ data, onClose }: PanelProps) {
  const { address, balance, onDisconnect, points, pointsSymbol = "LBN" } = data;
  return (
    <div className="flex flex-col gap-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-4 border-ink bg-void p-3">
        <dt className="font-title text-[10px] leading-6 text-sol-cyan">Member</dt>
        <dd title={address}>{shortAddress(address)}</dd>
        <dt className="font-title text-[10px] leading-6 text-sol-cyan">Balance</dt>
        <dd aria-live="polite">
          {balance === null ? (
            <span className="uc-blink">Loading...</span>
          ) : (
            <>
              <span className="uc-grad-text font-title text-sm">{balance.toFixed(2)} SOL</span>{" "}
              <span className="ml-1 border-2 border-sol-green px-1 text-base text-sol-green">DEVNET</span>
            </>
          )}
        </dd>
        <dt className="font-title text-[10px] leading-6 text-sol-cyan">Points</dt>
        <dd aria-live="polite">
          {points == null ? (
            <span className="uc-blink">Counting...</span>
          ) : (
            <span className="uc-grad-text font-title text-sm">{points} {pointsSymbol}</span>
          )}
        </dd>
      </dl>
      <p className="text-frost/70">Devnet SOL is free test money for learning. It has no real value.</p>
      <div className="flex justify-end">
        <PixelButton tone="danger" onClick={() => { onClose(); onDisconnect(); }}>Disconnect</PixelButton>
      </div>
    </div>
  );
}
