# Useless Club — build instructions

A private-feeling "clubhouse" website for you and your friends, built on Solana **devnet** (the free test network). It is useless on purpose. The goal is to learn Web3 by building it.

## How to use this file

1. Do **one step at a time**, in order.
2. A step is finished only when its **Check** works.
3. Then tick its box below, commit, and move on.
4. When working with Claude Code: it explains before coding, asks you one question after each step, and waits for your answer. Say **"Continue"** to resume.

## Progress

- [x] Step 1 — Project home and safety net
- [x] Step 2 — Test wallet and free devnet SOL
- [x] Step 3 — The pixel clubhouse page
- [x] Step 4 — Connect your wallet
- [x] Step 5 — The guest list
- [x] Step 6 — Write on the wall
- [x] Step 7 — Read the wall
- [x] Step 8 — Put it online and invite a friend

## The final result

You send your friend a link. They open it and click **Connect wallet** (Phantom).

- If their wallet is on the **guest list**, they enter the clubhouse.
- If not, they see "You're not on the list" with their address and a **Copy** button, so they can send it to you.
- Inside, they see their address and devnet SOL balance. If the balance is empty, a link to the free faucet appears.
- They write a message (140 characters max) and sign it. It is saved on the Solana blockchain.
- The wall shows the latest 20 messages from guest-list wallets: who, what, when, and a link to Solscan (devnet).

**Important:** nothing here is secret. Anyone can read these messages and addresses on the blockchain. The guest list only controls what your website shows and who can use its buttons. Never write anything private on the wall.

## How it works

```
You / friend
    │  clicks "Sign the wall"
    ▼
Website (Next.js, in the browser) ── asks to approve ──► Phantom wallet
    │                                                        │ signs
    │◄───────────────────────────────────────────────────────┘
    ▼
RPC node (the website's door into Solana devnet)
    ▼
Memo program (a program already on Solana that records a short text)
```

- **No server and no database.** The blockchain is the database.
- **No smart contract yet.** We use the Memo program, which already exists.
- **Reading the wall:** for each wallet on the guest list, ask Solana for its recent transactions, keep the ones whose memo starts with `uc1:` (our "Useless Club" tag), and sort by time.
- **Anti-fake check:** that list also includes transactions where someone else merely *mentions* your friend's address. So the app opens each matching transaction and keeps it only if your friend **signed and paid** for it.

This differs from the original curriculum, which sends every message to one fixed "wall address". Reading from the guest list is simpler, and strangers cannot spam the wall.

## Technical choices

| Topic | Choice | Why |
|---|---|---|
| Shape | One app that grows, one page per level | One setup, one link for friends |
| Network | Devnet only | Free test money, no real value |
| Website | Next.js + TypeScript + Tailwind | Common, well documented, easy to host |
| Solana library | `@solana/kit` | The current official JavaScript library |
| Wallet connection | `@solana/react` + `@solana/kit-plugin-wallet` | The newer Kit-based way; confirm in the docs at Step 4 |
| Messages | `@solana-program/memo` | No smart contract needed |
| Login | Phantom browser extension | Works today. Google login comes later (see below) |
| Guest list | List of addresses in a setting (`NEXT_PUBLIC_GUESTS`) | No database. Add a friend by editing one line |
| Fees | Each person uses the free faucet | Teaches how fees work; no secret key on a server |
| Look | Pixel art with CSS and a pixel font | No image files to draw |
| Hosting | Vercel free plan | A link your friends can open |
| Where we code | WSL (Ubuntu, Linux inside Windows), moved there during Step 3 | Windows Smart App Control blocked Next.js's compiler; the Solana tools need WSL later anyway |

**Why no Google login now:** it was planned with Phantom's toolkit, but when checked on 2026-12-07, Phantom's docs said new app sign-ups were paused.

## Folder layout

```
My-web-3-introduction/
├── instructions.md        ← this file
├── README.md              ← how to run it, what you learned
├── PROGRESS.md            ← your session log
├── GLOSSARY.md            ← words you learned, in your own words
├── .gitignore
└── web/                   ← the website
    ├── .env.local         ← your guest list (never committed)
    ├── app/
    │   ├── layout.tsx     ← frame around every page, pixel font
    │   ├── page.tsx       ← the clubhouse
    │   └── providers.tsx  ← sets up the Solana connection
    ├── components/        ← ConnectButton, Balance, SignForm, Wall
    └── lib/
        ├── config.ts      ← network settings and guest list, in one place
        ├── wall.ts        ← reading and checking messages
        └── wall.test.ts   ← proves fake messages are rejected
```

## Rules for building

- **Devnet only.** Never mainnet, never real money.
- **Never share a seed phrase or private key**, with anyone or any chat. The app never needs it.
- Use a **new test wallet**, never one holding real funds.
- Never commit `.env.local` or key files. Run `git status` before every commit.
- Check the current official docs before installing a library. Solana changes often.
- Keep it simple: no database, no server, no extra library without a reason.
- Keep it halal: no gambling, betting, lending, interest, speculation or memecoins.
- **One step = one commit**, for example `step 4: connect wallet`.

## Steps

### Step 1 — Project home and safety net
**Goal:** a tidy, safe repository.
**Build:** `.gitignore` (`node_modules/`, `.next/`, `.env`, `.env.local`, `*.keypair.json`, `id.json`, `target/`, `.anchor/`, `test-ledger/`), `PROGRESS.md`, `GLOSSARY.md`, a short `README.md`.
**Learn:** repository, commit, why secrets stay out of GitHub.
**Check:** create an empty file named `.env`, run `git status`, and confirm it is **not** listed. Delete it.

### Step 2 — Test wallet and free devnet SOL
**Goal:** a wallet with test money.
**Build:** nothing to code. Install Phantom from phantom.com, create a **new** wallet, write the recovery phrase on paper, turn on testnet mode with **Solana Devnet** (in Settings → Developer Settings), and get SOL at faucet.solana.com (limited to 2 requests every 8 hours).
**Learn:** wallet, public vs private key, SOL vs lamports, devnet.
**Check:** Phantom shows a devnet balance, and you can find your address on explorer.solana.com with the cluster set to Devnet.
**Question:** which can you share, the public key or the private key?

### Step 3 — The pixel clubhouse page
**Goal:** the website runs on your computer.
**Build:** create the Next.js app in `web/`. Make a pixel-art front page titled **Useless Club**: pixel font, chunky borders, a few colours. Keep text readable.
**Learn:** what a component is, what `npm run dev` does.
**Check:** `npm run dev` inside `web/`, then http://localhost:3000 shows the clubhouse.
**Your turn:** change the colours or the welcome sentence yourself.

### Step 4 — Connect your wallet
**Goal:** the site knows who you are.
**Build:** connect and disconnect buttons, short address, devnet balance, faucet link when the balance is 0. Network settings go in `lib/config.ts`.
**Learn:** wallet connection, RPC node, reading data from the chain.
**Check:** connect Phantom. The balance on the page matches Phantom. Disconnect works.
**Question:** did connecting let the website move your money? Why not?

### Step 5 — The guest list
**Goal:** only listed wallets get into the clubhouse.
**Build:** read addresses from `NEXT_PUBLIC_GUESTS` in `web/.env.local` (comma-separated). Listed wallets see the clubhouse; others see "You're not on the list", their address and a Copy button.
**Learn:** settings files, and why a check in the browser is a polite door, not a real lock.
**Check:** with your address listed, you get in. Remove it, restart, and you are refused.

### Step 6 — Write on the wall
**Goal:** your first transaction from your own website.
**Build:** a text box (140 characters max, empty not allowed) and **Sign the wall**. It sends a memo `uc1:your message`, with your wallet as signer. Show waiting, success (with Explorer link) and error states: rejected, not enough SOL, network problem.
**Learn:** transaction, instruction, program, signature, fee, confirmation.
**Check:** send "salam". Open the Explorer link and find your text. Then send one and click **Reject** in Phantom: the page shows a clear message and does not freeze.
**Your turn:** add a character counter.

### Step 7 — Read the wall
**Goal:** see everyone's messages.
**Build:** `lib/wall.ts` collects recent transactions for each guest, keeps `uc1:` memos, confirms the guest paid and signed, shows the latest 20 (short address, message, time, Solscan link) and refreshes after sending. Fetch one request at a time, because the free RPC node limits how fast you may ask. Add `lib/wall.test.ts` (run with `node --test`).
**Learn:** reading history from the chain, never trusting data without checking who signed it.
**Check:** your messages appear after a page reload. The test passes and includes: a stranger's memo that mentions a guest is rejected.
**Your turn:** show "you" next to your own messages.
**Known limit:** only each guest's last 100 transactions are searched. Plenty for now.

### Step 8 — Put it online and invite a friend
**Goal:** your friend uses your app.
**Build:** push to GitHub, import the repository in Vercel, set the root folder to `web`, add `NEXT_PUBLIC_GUESTS` in Vercel's settings. Write how to run it in `README.md`.
**Learn:** deploying, settings on a server. Note that the guest list is visible inside the website's code, which is fine because addresses are public.
**Check:** your friend installs Phantom, switches to devnet, opens the link, sends you their address, gets added (then you redeploy), gets faucet SOL and signs the wall. You see their message.
**Final questions:** what happens, step by step, when you click "Sign the wall"? Can anyone delete a message?

## Level 2 roadmap — Useless Points (not started)

Your own points token on devnet. For learning only: never sold or traded.
Check the current official docs before each step.

- [x] Step 9 — Install the Solana CLI in Ubuntu, create a separate devnet wallet in the terminal, send SOL. **Check:** the balance changes on Solscan.
- [x] Step 10 — Create the token by hand: mint, token account, mint some points, transfer to Phantom. **Check:** Phantom shows the points.
- [x] Step 11 — Give it a name, symbol and image. **Check:** Phantom and Solscan show them.
- [x] Step 12 — `/points` page: show my balance. **Check:** it matches Phantom.
- [x] Step 13 — Send points to another address. **Check:** both balances change.
- [ ] Step 14 — "Award points" button, only for the mint authority. **Check:** it works for you and fails for your friend.
- [ ] Step 15 — Your challenge: a leaderboard sorted by balance. **Check:** the order matches the real balances.

**Checkpoint questions:** mint account vs my token account? Why can only I create points? What if I removed the mint authority?

## Later chapters (detailed when you get there)

Each adds a page to the same app.

| Chapter | Page | You learn |
|---|---|---|
| A | Google login (optional) | Embedded wallets; check which provider accepts new apps |
| B | Command-line setup | WSL, Solana CLI, sending SOL from the terminal |
| C | Useless Points | Your own token, mint and token accounts |
| D | Badges | NFTs, metadata, Metaplex |
| E | Vote board | Your first smart contract (Rust + Anchor), PDAs, tests |
| F | Locked tickets | Program-controlled transfers, resale cap, security review |

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Balance is 0 but you used the faucet | Phantom or the app is on another network | Set both to devnet |
| Faucet refuses | Limit reached | Wait 8 hours, or have a friend send you devnet SOL |
| Error 429 or "Too Many Requests" | Free RPC node is rate-limiting | Wait a moment and reload |
| No Connect option | Phantom extension missing or locked | Install or unlock it, reload |
| "Not on the list" for a friend | Address mistyped, or no redeploy | Paste the full address, redeploy |
| `npm run dev` fails | Wrong folder or packages missing | `cd web`, then `npm install` |
| Windows says it blocked `next-swc` | You are running the old Windows copy | Work in the Linux copy: `~/My-web-3-introduction` in Ubuntu |

## Glossary

| Word | Plain meaning |
|---|---|
| Blockchain | A shared notebook that many computers keep; you can add lines, not erase them |
| Solana | The blockchain used here |
| Devnet | Solana's practice network with free, worthless money |
| dApp | A website whose important data lives on a blockchain |
| Wallet | Your keychain: holds your keys and signs for you |
| Public key / address | Like a mailbox number; safe to share |
| Private key / recovery phrase | The key to the mailbox; never share it |
| SOL / lamport | Solana's money; 1 SOL = 1,000,000,000 lamports |
| Transaction | A signed request to change something on the chain |
| Instruction | One action inside a transaction |
| Program | Code that lives on Solana ("smart contract") |
| Memo program | A ready-made program that records a short text |
| Fee | The tiny price paid to process a transaction |
| RPC node | A computer your website asks to read from or send to Solana |
| Explorer | A website for looking up anything on the chain |
