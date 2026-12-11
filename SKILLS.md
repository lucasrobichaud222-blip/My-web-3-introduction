# What I can do on Solana — my skills

Everything I have learned to do, with what it is and how to do it again. **Devnet only.**
For the exact terminal commands, see [SOLANA-CLI.md](SOLANA-CLI.md). For word meanings, see [GLOSSARY.md](GLOSSARY.md).

---

## Wallets and money

### Create a test wallet in Phantom
**What it is:** a keychain on my browser that holds my keys and signs for me.
**How to redo it:** install Phantom from phantom.com, create a **new** wallet, write the recovery phrase on paper, turn on testnet mode and choose **Solana Devnet**. Never use a wallet with real money.

### Get free devnet SOL
**What it is:** practice money for paying fees.
**How to redo it:** go to faucet.solana.com, paste my address, request SOL (limited to 2 requests every 8 hours). Or ask a friend to send some.

### Tell public from private
**What it is:** the public key (address) is safe to share. The private key and recovery phrase never leave me.
**How to redo it:** before sharing anything, ask "is this an address, or a key or phrase?" Only addresses are shared.

### Create a second wallet in the terminal
**What it is:** a workshop wallet for the Solana CLI, stored in `~/.config/solana/id.json`.
**How to redo it:** `solana config set --url devnet`, then `solana-keygen new`. Keep the recovery phrase off every chat and screenshot. See [SOLANA-CLI.md](SOLANA-CLI.md).

### Send SOL from the terminal
**What it is:** a signed transaction I write myself. The sender pays a small fee (5,000 lamports).
**How to redo it:** `solana transfer <WHO_RECEIVES> <HOW_MUCH>`, check the address first, then read the receipt on Solscan.

### Read a transaction on Solscan
**What it is:** every transaction has a **signature**, a receipt number anyone can look up.
**How to redo it:** open `https://solscan.io/tx/SIGNATURE?cluster=devnet`. The `?cluster=devnet` part is essential.

---

## Building the Useless Club website

### Run the site on my computer
**What it is:** a local copy of the site for testing.
**How to redo it:** in Ubuntu, `cd ~/My-web-3-introduction/web`, `npm install` (first time), `npm run dev`, then open http://localhost:3000.

### Connect a wallet to a website
**What it is:** the site asks Phantom for my public address. It cannot move my money; every action needs my approval.
**How to redo it:** the code is in `web/components/ConnectButton.tsx` and `web/app/providers.tsx`. Click **Connect wallet**, approve in Phantom.

### Show a balance from the chain
**What it is:** the site asks an RPC node, a computer that answers questions about Solana.
**How to redo it:** see `web/components/Balance.tsx`. Network settings live in `web/lib/config.ts`.

### Make a guest list
**What it is:** only listed wallets enter the room. It is a polite door in the browser, not a real lock.
**How to redo it:** put addresses in `web/.env.local` under `NEXT_PUBLIC_GUESTS`, then restart the server. See the README.

### Send a transaction from the site
**What it is:** pinning a note sends a signed transaction to the Memo program, a ready-made program that records a short text. Phantom asks me to approve.
**How to redo it:** open the notice board in `/club`, write a note, approve. Code: `web/components/club/Club.tsx`.

### Read notes from the chain, and check who wrote them
**What it is:** the site lists each guest's transactions, keeps memos starting with `uc1:`, and only accepts a note if the guest **paid and signed**. A stranger who just mentions a guest is rejected.
**How to redo it:** see `web/lib/wall.ts` and its tests. Run them with `npm test`.

### Handle errors kindly
**What it is:** a rejected approval, an empty balance or a network problem each show a clear message.
**How to redo it:** see `web/lib/send-error.ts`. To try it, click **Reject** in Phantom.

### Put the site online
**What it is:** Vercel builds my GitHub code and serves it at a public address.
**How to redo it:** push to GitHub, import the repository in Vercel, set Root Directory to `web`, add `NEXT_PUBLIC_GUESTS`, Deploy. Use the short `.vercel.app` address. After changing the guest list in Vercel, **redeploy**.

### Add a friend to the guest list
**What it is:** the list is baked into the site when it is built.
**How to redo it:** ask for their address, add it with a comma in Vercel (**Settings → Environment Variables**), then **Redeploy**. Add it to `web/.env.local` too for local use.

---

## My own token: Lebanon Points (LBN)

**Key idea:** three different things. My **wallet** signs and is the mint authority. My **token account** holds my balance. The **mint account** is the token's own record (supply, decimals, name, authority). See the table in [SOLANA-CLI.md](SOLANA-CLI.md).

### Create a token
**What it is:** a **mint account**, the token's official record: supply, decimals and who may create more. It starts at zero.
**How to redo it:** `spl-token create-token --program-2022 --enable-metadata --decimals 0`. Decimals and metadata room cannot be added later.

### Create a token account
**What it is:** a wallet's pocket for one token. A wallet needs one per token.
**How to redo it:** `spl-token create-account <MINT>`.

### Mint points
**What it is:** creating new points. Only the **mint authority** can, which raises the supply.
**How to redo it:** `spl-token mint <MINT> <AMOUNT>`.

### Send points to another wallet
**What it is:** moving points between pockets. The supply does not change.
**How to redo it:** `spl-token transfer <MINT> <AMOUNT> <WHO_RECEIVES> --fund-recipient`.

### Check balances and supply
**What it is:** how many points I hold, and how many exist in total.
**How to redo it:** `spl-token accounts`, `spl-token supply <MINT>`, `spl-token display <MINT>`.

### Give the token a name, symbol and image
**What it is:** the chain stores the name, the symbol and a link. The picture sits on my website, reached through a small JSON file.
**How to redo it:** put `points.png` and `points.json` in `web/public/`, push, check both links open, then run `spl-token initialize-metadata <MINT> "<NAME>" "<SYMBOL>" <LINK_TO_JSON>`.

### Change the metadata
**What it is:** the update authority can change it as many times as needed, for a tiny fee.
**How to redo it:** to change the picture or description, replace the files and push; nothing changes on-chain. To change the name, symbol or link: `spl-token update-metadata <MINT> <name|symbol|uri> "<NEW_VALUE>"`. Wallets may take a while to refresh.

### Show my token balance on a page
**What it is:** the site asks the RPC node for the token accounts I own for one mint and adds them up.
**How to redo it:** run the site, open `/points`, connect Phantom. Code: `web/components/points/PointsPanel.tsx` and `web/lib/points.ts`.

### Send tokens from the website
**What it is:** one transaction with two instructions: create the receiver's token account if missing, then transfer. Phantom asks me to approve. The page checks the address and amount first.
**How to redo it:** on `/points`, enter the receiver's address and a whole number, click **Send**, approve. Code: `web/components/points/SendPoints.tsx` and `web/lib/send-points.ts`.

### Add a program library to the project
**What it is:** `@solana-program/token-2022` gives the site ready-made token instructions. Always check the package and its version before installing.
**How to redo it:** in `web`, run `npm install @solana-program/token-2022`.

### Run the site on another port
**What it is:** a Windows program was using port 3000, so the browser showed the wrong project.
**How to redo it:** in `web`, run `npm run dev -- -p 3001`, then open http://localhost:3001.

### Hand the mint authority to another wallet
**What it is:** a token has exactly one mint authority. I moved it from my CLI wallet to Phantom so the website can mint with my approval. Only the public address is used.
**How to redo it:** `spl-token authorize <MINT> mint <NEW_ADDRESS>`, then check with `spl-token display <MINT>`. Double-check the address first: a wrong one locks minting forever.

### Award points from the website
**What it is:** a form in the Points Counter, shown only to the mint authority. One transaction creates the receiver's token account if needed and mints into it. Phantom signs as authority. The real lock is on the blockchain, which refuses a mint without the authority's signature.
**How to redo it:** connect the authority wallet, open the Points Counter in `/club`, enter an address and a whole number, click **Award**, approve. Code: `web/components/points/AwardPoints.tsx`.

### Remove the mint authority (not done yet)
**What it is:** setting the mint authority to none fixes the supply forever. Good for trust, but permanent.
**How to redo it:** `spl-token authorize <MINT> mint --disable`. Read `--help` first and only do it on a token I will not need to mint again.

### Show a leaderboard
**What it is:** the site reads each guest's points from the chain, one request at a time, then sorts them biggest first. Wallets with no points are left out. The sorting function is tested separately.
**How to redo it:** open the Points Counter in `/club`, or `/points`. Code: `web/lib/leaderboard.ts` and `web/components/points/Leaderboard.tsx`. Run the tests with `npm test`.

---

## Working habits

### Save my work safely
**What it is:** a commit is a save point; a push uploads it to GitHub.
**How to redo it:** `git status`, check no `.env` or key file is listed, then commit and push.

### Keep secrets out
**What it is:** `.env.local` and key files are never committed.
**How to redo it:** the `.gitignore` already excludes them. Always read `git status` before committing.
