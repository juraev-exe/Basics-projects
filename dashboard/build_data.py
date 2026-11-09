import json
import re
import urllib.parse
from pathlib import Path, PurePosixPath


ROOT = Path(__file__).resolve().parents[1]
DASHBOARD = Path(__file__).resolve().parent


def display_title(relative_path: str) -> str:
    path = PurePosixPath(relative_path)
    stem = path.stem
    if stem.lower() in {"main", "solution"}:
        stem = path.parent.name
    return re.sub(r"\s+", " ", re.sub(r"[-_.]+", " ", stem)).strip()


def get_collection(relative_path: str) -> str:
    posix = relative_path.lower()
    if posix.startswith("leetcode/"):
        return "LeetCode"
    if "beginner-100-practice" in posix:
        return "Codeforces Beginner 100"
    if "codeforces" in posix:
        return "Codeforces Contests"
    if "acmp" in posix:
        return "ACMP"
    if "competitive-programming" in posix:
        return "Competitive programming"
    return "Practice & Sandbox"


def main() -> None:
    solutions = []
    
    for source in ROOT.rglob("*.cpp"):
        rel_parts = source.relative_to(ROOT).parts
        if any(p.startswith(".") or p in {"node_modules", "assets", "30.09.2026_BackUp", "dashboard"} for p in rel_parts):
            continue

        relative = source.relative_to(ROOT).as_posix()
        collection = get_collection(relative)
        solutions.append(
            {
                "title": display_title(relative),
                "collection": collection,
                "path": relative,
                "href": "../" + urllib.parse.quote(relative, safe="/"),
            }
        )

    solutions.sort(key=lambda solution: (solution["collection"], solution["title"].casefold()))
    output = "window.PRACTICE_SOLUTIONS = " + json.dumps(
        solutions, ensure_ascii=False, separators=(",", ":")
    ) + ";\n"
    (DASHBOARD / "solutions.js").write_text(output, encoding="utf-8")
    print(f"Indexed {len(solutions)} solution files into dashboard/solutions.js")


if __name__ == "__main__":
    main()
