# Next.js Project — Setup & Git Workflow

This is a **Next.js** project currently developed **locally** (deployment target is undecided). It uses **Bun** strictly as the package manager, while Next.js runs on **Node.js**.

---

## Non-Negotiable Rules

1. **Use Bun only.** Do **not** run `npm`, `yarn`, or `pnpm` anywhere in this repo.
   - **Why:** Mixing package managers creates competing lockfiles (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`) and mismatched dependency trees that break installs across teammates' machines. Bun also installs packages significantly faster.
   - **Runtime note:** Use Bun as the **package manager**, not the runtime. Run `bun run dev` and `bun run build` as shown below—do **not** pass `--bun` (e.g., `bun --bun run dev`) unless the team agrees to switch runtimes.
2. **Work only on your personal branch.** Each contributor uses one permanent branch named after their lowercase first name (e.g., `alex`; use `first-last` if two members share a name). Never edit another member's branch.
3. **Never push or merge directly to `main`.** Open a **Pull Request (PR)** for every change—no exceptions for small edits, copy tweaks, or bug fixes.
4. **Do not merge your own PR.** Every PR is reviewed and merged by the team lead / repository maintainers.
5. **Do not resolve merge conflicts yourself.** Stop, keep your work intact, and hand the PR link to the team lead.

---

## Prerequisites

- **Git** configured with your GitHub account.
- **Node.js** (current LTS version) installed to run Next.js.
- **Bun** installed from [bun.sh](https://bun.sh). Confirm both tools work:

```bash
node --version
bun --version
```

---

## Getting Started (First-Time Setup)

1. **Clone the repository and enter the project folder:**

```bash
git clone <repo-url>
cd <repo-folder>
```

2. **Install dependencies with Bun:**

```bash
bun install
```

3. **Set up environment variables (`.env.local`):**
   - If the repository includes `.env.example`, copy it to `.env.local` and fill in the required values:

```bash
cp .env.example .env.local
```

   - *(Windows PowerShell)*: `Copy-Item .env.example .env.local`
   - If no `.env.example` exists yet, create `.env.local` in the project root once the project needs secret keys or environment-specific URLs.
   - Ask the team lead for any required values—**never hardcode secrets or commit `.env.local` to Git**. Restart `bun run dev` whenever you edit `.env.local`.

4. **Create your personal branch from an up-to-date `main`:**

   Replace `firstname` below with your lowercase first name. Reuse this same branch for all future work.

```bash
git switch main
git pull origin main
git switch -c firstname
git push -u origin firstname
```

5. **Start the local development server:**

```bash
bun run dev
```

Open `http://localhost:3000` in your browser. The app auto-reloads as you edit files under `app/` (the homepage lives at `app/page.tsx`).

---

## Example Workflow (Every Change)

Follow these five steps for every change—whether it is a one-line text fix or a new feature.

### 1. Sync your branch with `main`

Always pull the latest `main` before starting new work:

```bash
git switch firstname
git pull --no-rebase origin main
```

- If `package.json` or the Bun lockfile (`bun.lock` or `bun.lockb`) changed, sync dependencies:

```bash
bun install
```

- If Git prints a **CONFLICT** message, do **not** try to fix it. Abort cleanly and ping the team lead:

```bash
git merge --abort
```

### 2. Build and verify locally

Make edits only on your personal branch (`firstname`).

- Add dependencies using Bun only:

```bash
bun add package-name
bun add -D dev-package-name
```

- Develop locally with `bun run dev`.
- Run a production build check before pushing so broken TypeScript/Next.js builds don't clog review:

```bash
bun run build
```

### 3. Commit and push to your branch

Check what is staged before committing so `.env.local` or stray lockfiles never sneak in:

```bash
git status
git add .
git commit -m "Describe what changed clearly"
git push origin firstname
```

### 4. Raise a Pull Request

1. Open the repository on GitHub and click **Compare & pull request** (or **New pull request**).
2. Confirm the **base** branch is `main` and the **compare** branch is `firstname`.
3. Write a brief summary of what changed and why. Attach a screenshot or short recording for any UI change.
4. Wait for the CI checks to pass and for the team lead / repository maintainers to review and merge. Do **not** stack unrelated work on your branch while the PR is open.

### 5. Sync after merge

Once your PR is merged, pull the updated `main` back into your branch before starting the next task:

```bash
git switch firstname
git pull --no-rebase origin main
bun install
```

---

## Handling Merge Conflicts

If Git reports a conflict in your terminal **or** GitHub says *"This branch has conflicts that must be resolved"*:

1. **Local pull conflict:** Run `git merge --abort` to return your branch to a clean state.
2. **Protect unpushed work:** If you already committed changes on your branch, push your branch (`git push origin firstname`) so nothing is lost.
3. **Hand off to the team lead:** Share the link to your Pull Request (and a screenshot of the error, if local). Wait for the team lead to resolve it.

**Never** run `git rebase`, `git push --force`, or edit conflict markers directly inside GitHub's web editor.

---

## Maintainer Merge Settings

Because contributors stay on long-lived personal branches:

- Merge PRs using **"Create a merge commit"** only. Do **not** use *Squash and merge* or *Rebase and merge*—rewriting history on a persistent branch causes repeated phantom conflicts on future PRs.
- Do **not** delete the contributor's branch after merging.

---

## Quick Command Reference

| Task | Command |
| --- | --- |
| Install dependencies | `bun install` |
| Add a dependency | `bun add package-name` |
| Add a dev dependency | `bun add -D package-name` |
| Start dev server (Node.js) | `bun run dev` |
| Run production build | `bun run build` |
| Switch to your branch | `git switch firstname` |
| Sync latest `main` safely | `git pull --no-rebase origin main` |
| Undo a conflicted pull | `git merge --abort` |
| Push your branch | `git push origin firstname` |
