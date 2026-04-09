# Nextjr

Το `nextjr/` είναι η πιο λιτή εκδοχή του project. Δεν είναι το πιο εντυπωσιακό κομμάτι οπτικά, αλλά είναι χρήσιμο όταν θέλεις να δοκιμάσεις γρήγορα τα mock backend routes και να έχεις ένα καθαρότερο MVP surface για testing.

## Τι θα βρεις εδώ

- ένα απλό API quick-check page στο `/`
- mock auth flow
- mock endpoints για accounts, transactions, card controls, requests, allowance, notifications και gamification
- πιο lightweight setup σε σχέση με το `frontend/`

## Stack

Το app χρησιμοποιεί Next.js 16, React 19, Tailwind CSS 4 και TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Μετά άνοιξε το `http://localhost:3000`.

## Demo credentials

- `parent@demo.com` / `demo`
- `nikos@demo.com` / `demo`
- `maria@demo.com` / `demo`

## Σημείωση

Αν θέλεις το πιο πλήρες UI demo, δες το `frontend/`. Αν θέλεις να καταλάβεις πώς είναι στημένο συνολικά το repository και πώς συνδέονται τα διάφορα μέρη του, ξεκίνα από το root `README.md`.
