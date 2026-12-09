# Useless Club

A "useless" pixel-art clubhouse on **Solana devnet**, for me and my friends, built to learn Web3.

Everything runs on devnet (free test network): no real money, no trading, no speculation.

## Run it (inside Ubuntu / WSL)

```bash
cd ~/My-web-3-introduction/web
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

Stop it with Ctrl+C.

## Notes

- [Build plan](instructions.md)
- [My progress](PROGRESS.md)
- [Glossary](GLOSSARY.md)
- [Solana CLI cheat sheet](SOLANA-CLI.md)

## Add a guest

Open `web/.env.local` and put each wallet address on its own line, between the quotes:

```
NEXT_PUBLIC_GUESTS="
FirstAddress
SecondAddress
"
```

Save, then restart the server (Ctrl+C, then `npm run dev`).

## Test it

```bash
cd ~/My-web-3-introduction/web
npm test
```
