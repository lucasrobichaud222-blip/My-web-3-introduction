import Link from "next/link";
import { ConnectButton } from "@/components/ConnectButton";

// The clubhouse front page (the address "/").
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <section className="w-full max-w-xl border-4 border-cream bg-panel p-8 text-center shadow-[8px_8px_0_0_#000]">
        <h1 className="font-title text-2xl leading-relaxed text-gold">
          Useless Club
        </h1>
        <p className="mt-6">Welcome, this is the power of WEB3, enjoy the useless club!</p>
        <p className="mt-2 text-mint">Running on Solana devnet</p>
        <div className="mt-6">
          <ConnectButton />
        </div>
        <Link className="mt-6 inline-block text-gold underline" href="/club">
          Walk into the pixel room
        </Link>
        <br />
        <Link className="mt-3 inline-block text-gold underline" href="/points">
          My Lebanon Points
        </Link>
      </section>
    </main>
  );
}
