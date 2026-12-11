# My Web3 Progress

## Current position
Level 1 done: online at https://my-web-3-introduction.vercel.app/club
Level 2 done (Lebanon Points, steps 9-15). Next: Level 3, event badges (NFTs). First: answer the Level 1 final questions and re-check the Level 2 mix-up: wallet vs token account vs mint account.
The project lives in Ubuntu (WSL) at ~/My-web-3-introduction. Work only in that copy.
Review next time: what does `npm run dev` do? Commit vs push?

## Completed
- [x] Wall (instructions.md steps 1-8)
- [x] Level 2 - Token
- [ ] Level 3 - Badges
- [ ] Level 4 - Vote board
- [ ] Level 5 - Tickets

## Session log
### 2026-12-07
- What I built: the build plan, the safety net (step 1), a devnet wallet (step 2), the pixel page (step 3), wallet connection (step 4), guest list (step 5)
- What I learned: repository, commit, .gitignore, public vs private key, WSL, running a dev server
- What confused me (review next time): what a dApp is

### 2026-12-08
- What I built: the pixel room, pinning notes on devnet, reading them back, a Solscan link on each note
- What I learned: a note is a transaction with a signature; the blockchain is public
- What confused me (review next time): devnet is a separate practice network, not a branch of the main one
- Also: deployed the site on Vercel (step 8); only the production address is public
- Level 2 so far: installed the Solana CLI, created Lebanon Points, minted 100, sent 30 to Phantom, added name, symbol and image
- Review: supply stays the same when points are sent; the name is on-chain, the picture is on my website
- Also: built the /points page (balance) and a Send box, which builds two instructions in one transaction
- Review: who pays the deposit for a new token account? Why does the site check amounts before Phantom?
- Note: a Windows program also uses port 3000, so run the club with `npm run dev -- -p 3001`
- Also: handed the mint authority to Phantom, built the Award points form (visible only to the mint authority)
- Learned: a token has exactly one mint authority; the lock is the signature, not the address
- Also: built the leaderboard (ranking function with tests, reads each guest's points one at a time)
- Review: why is reading balances one guest at a time slow for 50 friends?
### 2026-12-10
- What I built: Level 2 end to end: a token, a points page, Send, Award (mint authority only) and a leaderboard
- What I learned: wallet, token account and mint account are three different things; only one mint authority at a time; the lock is the signature
- What confused me (review next time): the mint account is the token's own record, not an account linked to my wallet
