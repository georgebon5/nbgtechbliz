# Parallel Development Workflow (Dev1 + Dev2)

> **HACKATHON MODE** — Same Next.js monorepo. Dev1 = API routes. Dev2 = UI/pages.
> Στόχος: να δουλεύουν δύο υπολογιστές ταυτόχρονα χωρίς conflicts.

---

## 1) Repo Structure (conflict-free zones)

```
nextjr/
├── app/
│   ├── api/          ← DEV1 ONLY (backend routes)
│   ├── child/        ← DEV2 ONLY (child UI pages)
│   ├── parent/       ← DEV2 ONLY (parent UI pages)
│   └── page.tsx      ← DEV2 ONLY (login page)
├── lib/
│   └── mockData.ts   ← DEV1 writes this, DEV2 reads it
├── components/       ← DEV2 ONLY (UI components)
└── types/            ← SHARED (touch carefully, small commits)
```

**Rule**: Dev1 never touches `app/child/`, `app/parent/`, `components/`.
**Rule**: Dev2 never touches `app/api/`, `lib/mockData.ts`.

---

## 2) Branch Strategy

- Main branch: `main` (σταθερό)
- Feature branches:
  - Dev1: `dev1/<task-id>`
  - Dev2: `dev2/<task-id>`

Examples:
- `dev1/DEV1-T1-mock-auth`
- `dev2/DEV2-T1-app-skeleton`

---

## 3) Start New Task

```bash
git checkout main
git pull origin main
git checkout -b dev1/DEV1-T1-mock-auth   # Dev1
# or
git checkout -b dev2/DEV2-T1-app-skeleton  # Dev2
```

---

## 4) Work + Commit + Push

```bash
git add .
git commit -m "DEV1-T1: mock auth endpoints + user data"
git push -u origin dev1/DEV1-T1-mock-auth
```

---

## 5) Merge Protocol

When task is done:
1. Push your branch.
2. Merge directly to `main` (hackathon = no PR reviews needed).
3. Other dev syncs:

```bash
git checkout main && git pull origin main
git checkout <my-branch>
git merge main
```

---

## 6) Claude Prompt Templates

```text
I am Dev1. Complete task DEV1-T1 from DEV1_TASKS.md.
Keep scope strict to this task.
After finish: provide commit message and next task suggestion.
```

```text
I am Dev2. Complete task DEV2-T1 from DEV2_TASKS.md.
Keep scope strict to this task.
After finish: provide commit message and next task suggestion.
```

---

## 7) Shared Types Contract

When Dev1 creates an API response shape, write the TypeScript type in `types/api.ts`.
Dev2 imports from there. This is the handshake between backend and frontend.

Example `types/api.ts`:
```ts
export type Child = {
  id: string
  name: string
  age: number
  avatar: string
}

export type AccountBalances = {
  spend: number
  save: number
  give: number
  invest: number
}
```

---

## 8) Quick Commands

```bash
# Sync main
git checkout main && git pull origin main

# Update feature branch from main
git merge main

# Quick publish
git add . && git commit -m "<message>" && git push
```
