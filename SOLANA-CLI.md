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
