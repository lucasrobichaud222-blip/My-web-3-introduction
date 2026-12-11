# Solana CLI — my cheat sheet

Commands I have learned. Run them in an **Ubuntu (WSL)** terminal. **Devnet only.**

## Safety first

- Never share, screenshot or commit the **recovery phrase**.
- `~/.config/solana/id.json` **is** my private key. Never open it in a chat or copy it into a project.
- Never run `solana-keygen new --force`: it overwrites my wallet.
- A sent transaction cannot be undone. Check the address before pressing Enter.

## Install (done once)

```bash
sh -c "$(curl -sSfL https://release.anza.xyz/stable/install)"
echo 'export PATH="$HOME/.local/share/solana/install/active_release/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

| Command | What it does |
|---|---|
| `solana --version` | Shows the CLI version |
| `spl-token --version` | Shows the token tool version |

## Setup

| Command | What it does |
|---|---|
| `solana config set --url devnet` | Use the practice network |
| `solana config get` | Show which network and wallet file are in use |
| `solana-keygen new` | Create a wallet. **Its output is secret** |

## Everyday

| Command | What it does |
|---|---|
| `solana address` | Show my public address (safe to share) |
| `solana balance` | Show how much SOL I have |
| `solana transfer <WHO_RECEIVES> <HOW_MUCH>` | Send SOL. No approval popup: Enter sends it |

If the receiving address has never held SOL, add `--allow-unfunded-recipient`.

## Look up a transaction

The transfer prints a **Signature**. Put it in this address:

```
https://solscan.io/tx/YOUR_SIGNATURE?cluster=devnet
```

## Tokens

My points token (mint address): `Ai4tpxWL4mkfunWiadLzTjzJaU3ZdMT5cJcjkyF6HkGT`

| Command | What it does |
|---|---|
| `spl-token create-token --program-2022 --enable-metadata --decimals 0` | Create a new mint (whole points, room for a name and image) |
| `spl-token create-account <MINT>` | Create my token account (my pocket) for that token |
| `spl-token mint <MINT> <AMOUNT>` | Create new points (mint authority only) |
| `spl-token transfer <MINT> <AMOUNT> <WHO_RECEIVES> --fund-recipient` | Send points, creating the receiver's token account if needed |
| `spl-token accounts` | Show my token balances |
| `spl-token supply <MINT>` | Show how many points exist in total |

## Token name, symbol and image (metadata)

The chain stores the name, the symbol and a **link**. The picture itself is too expensive to store there, so a website holds it.

```
token (on-chain): name, symbol, link ──► points.json (website) ──► points.png (website)
```

### Hold the image on the web

1. Put a square image you made, or may use, in `web/public/points.png`.
2. Create `web/public/points.json`:
   ```json
   {
     "name": "YOUR NAME",
     "symbol": "YOUR SYMBOL",
     "description": "One short sentence.",
     "image": "https://my-web-3-introduction.vercel.app/points.png"
   }
   ```
3. Commit and push. Vercel redeploys, and everything in `web/public/` becomes public.
4. Open `https://my-web-3-introduction.vercel.app/points.json` and its image link in the browser. Both must load before going on.

If the website or the files disappear, the token keeps its name and symbol but loses its picture.

### Commands

| Command | What it does |
|---|---|
| `spl-token initialize-metadata <MINT> "<NAME>" "<SYMBOL>" <LINK_TO_JSON>` | Add name, symbol and link (once) |
| `spl-token update-metadata <MINT> <FIELD> "<NEW_VALUE>"` | Change `name`, `symbol` or `uri` later |

The command used for my token:

```bash
spl-token initialize-metadata Ai4tpxWL4mkfunWiadLzTjzJaU3ZdMT5cJcjkyF6HkGT "Lebanon Points" "LBN" https://my-web-3-introduction.vercel.app/points.json
```

| Command | What it does |
|---|---|
| `spl-token display <MINT>` | Show a token's supply, authorities, name, symbol and link |

## Ideas to remember

- **Wallets:** each has its own private key, so its own address. My CLI wallet and Phantom are different.
- **Fee:** the sender pays it. A simple transfer cost 0.000005 SOL (5,000 lamports).
- **Mint account:** the token's official record. **Token account:** one wallet's pocket for that token.
- **Supply:** all points in existence. Sending points does not change it; minting raises it.
- **Mint authority:** only this wallet can create points. Right now: my CLI wallet.
- **Rent:** a small SOL deposit paid to store a new account.
- **Decimals** and metadata room are chosen when the token is created.

## Send points to Phantom (example)

```bash
spl-token transfer Ai4tpxWL4mkfunWiadLzTjzJaU3ZdMT5cJcjkyF6HkGT 20 <PHANTOM_ADDRESS> --fund-recipient
```

Points use `spl-token transfer`; plain SOL uses `solana transfer`.

## Hand over the mint authority

```bash
spl-token authorize <MINT> mint <NEW_ADDRESS>
```

Only one address can be the mint authority at a time. After this, the old wallet cannot mint anymore.
My mint authority is now my Phantom wallet. Check it with `spl-token display <MINT>`.

## Remove the mint authority (permanent: do not do it by accident)

```bash
spl-token authorize <MINT> mint --disable
```

This sets the authority to none, so **nobody can ever mint again** and the supply is fixed. It cannot be undone. Check `spl-token authorize --help` first. I have not done this on my token.

## The three things people mix up

| What | Example (mine) | Is |
|---|---|---|
| Wallet | Phantom, `G6Pc…SX91` | **Me.** Holds SOL, signs, and is the mint authority |
| Token account | `GWXK…Nr8z` | My pocket for LBN. My balance is stored here |
| Mint account | `Ai4tpx…HkGT` | The token's own record: supply, decimals, name, authority. Owned by the Token program, not by any wallet |

Sending points changes two **token accounts**. The mint account stays the same, and the supply only changes when points are minted.
