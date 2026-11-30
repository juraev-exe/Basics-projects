# C++ Solutions Collection

This repository is a curated collection of C++ solutions for programming problems (Codeforces, LeetCode, and other practice tasks). It is organized to make it easy to find, build, and run individual problem solutions for learning and interview preparation.

Key points:
- Primary language: C++ (standalone `.cpp` solution files)
- Main source folders: `Competitive-Programming/` (contest problems), `leetcode/` (LeetCode solutions), `Learning/` (concepts and algorithms)

## Goals

- Collect and document solved problems for future reference
- Provide reproducible build/run instructions for each solution
- Improve repository hygiene (ignore build artifacts, add CI and tests when appropriate)

## Repository layout

- `Competitive-Programming/` — contest solutions organized by platform (Codeforces, ACMP, Other)
- `leetcode/` — LeetCode solutions by difficulty (Easy, Medium, Hard)
- `Learning/` — educational code (Basic-Concepts, Algorithms, Data-Structures)

## Quickstart — build & run

Requirements:
- A C++ compiler (GCC/g++, Clang, or MSVC)
- Recommended: a modern C++ toolchain (GCC >= 9, Clang >= 10)


Tips:
- If a solution requires additional files or libraries, check the top of the `.cpp` for comments explaining flags or inputs.

## Animated preview

Here's a small animated preview for the repository. If your viewer supports SVG animation these will play inline; otherwise they show as static images.

<p align="center">
	<img src="assets/animations/anim-spinner.svg" width="80" alt="spinner" />
	<img src="assets/animations/anim-pulse.svg" width="80" alt="pulse" />
	<img src="assets/animations/anim-dots.svg" width="140" alt="dots" />
</p>

## Profiles & competitive accounts

You can find my practice and contest profiles here:

- Codingame: https://www.codingame.com/profile/508f92a578c56116163a564681cff9c08816333
- CodeCombat: https://codecombat.com/user/juraevexe
- CodeCrafters: https://app.codecrafters.io/users/juraev-exe
- ACMP: https://acmp.ru/index.asp?main=user&id=514230
- LeetCode: https://leetcode.com/u/abubAkrJuraev2004/
- Codeforces: https://codeforces.com/profile/AbubakrJ

## Practice dashboard

The `dashboard/` folder contains a searchable overview of the C++ solutions in
this repository. It runs without a frontend dependency or build step.

Refresh its solution index after adding or removing files:

```powershell
python dashboard\build_data.py
```

To open the dashboard, start a local web server from the repository root:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/dashboard/`.

## Contribution guidelines

- Keep each file focused on one problem and name files clearly (`problemname.cpp` or `contest_problem.cpp`).
- Add a short comment header in each solution with: problem name/source, brief approach, and compile instructions if non-standard.
