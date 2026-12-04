#!/usr/bin/env python3
"""Safely consolidate legacy duplicate music folders into V17 canonical folders."""
from __future__ import annotations
import hashlib, shutil, subprocess, sys, tempfile
from pathlib import Path
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
SONGS = ROOT / "songs"
AUDIO_EXTS = {".mp3", ".m4a", ".aac", ".ogg", ".wav", ".opus"}
CANONICAL = [
    "intro-typing", "intro-title", "2016", "2017", "2018-breakup", "2018", "2019", "2020", "2021-long-gap",
    "2021-incoming-call", "2021-everything-changed", "2021-december-7th", "2022", "2023", "2024", "2025", "2026",
    "our-story", "finally", "sorry", "10-nandri", "then-now", "memory-archive", "surprise-me", "tiny-gifts",
    "chat-1096-days", "our-numbers", "anniversary-reply", "proposal-ring", "wedding", "love-anniversary", "default",
]
ALIASES = {
    "2016-namba-vitu-kitta": "2016",
    "2017-12th-exam-leave": "2017",
    "2018-8-months-silence": "2018",
    "2018-january-goodbye": "2018-breakup",
    "2019-friend-for-you-wife-for-me": "2019",
    "2020-same-dress": "2020",
    "2021": "2021-long-gap",
    "2022-first-time-couple": "2022",
    "2023-cafe-season": "2023",
    "2024-same-love-same-energy": "2024",
    "2025-growing-up": "2025",
    "2026-right-now": "2026",
    "dec7": "2021-december-7th",
    "everything-changed": "2021-everything-changed",
    "finale": "anniversary-reply",
    "sorry-baby": "sorry",
    "ten-varusham-nandri": "10-nandri",
}

def sha(path: Path) -> str:
    h=hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda:f.read(1024*1024),b""):
            h.update(chunk)
    return h.hexdigest()

def generated_note(path: Path) -> bool:
    if path.name.lower() not in {"readme.txt", ".gitkeep"}:
        return False
    if path.name.lower()==".gitkeep": return True
    try: t=path.read_text(encoding="utf-8",errors="ignore").lower()
    except OSError: return False
    return any(x in t for x in ["legacy folder", "dedicated folder", "put .mp3 files here", "add your mp3 files here", "use this folder for"])

def unique_destination(dest: Path, alias: str, source: Path) -> Path:
    if not dest.exists(): return dest
    if dest.is_file() and sha(dest)==sha(source): return dest
    stem,suffix=dest.stem,dest.suffix
    candidate=dest.with_name(f"{stem}__from_{alias}{suffix}")
    n=2
    while candidate.exists():
        if candidate.is_file() and sha(candidate)==sha(source): return candidate
        candidate=dest.with_name(f"{stem}__from_{alias}_{n}{suffix}"); n+=1
    return candidate

def main() -> int:
    if not SONGS.exists():
        print("songs/ folder was not found."); return 1
    timestamp=datetime.now().strftime("%Y%m%d_%H%M%S")
    backup=Path(tempfile.gettempdir())/f"LoveAnniversary_SongFolderBackup_{timestamp}"
    changed=[]; duplicate_files=[]; notes=[]; untouched=[]

    # Backup each alias folder before changing anything.
    existing=[a for a in ALIASES if (SONGS/a).exists()]
    if existing:
        backup.mkdir(parents=True,exist_ok=True)
        for alias in existing:
            shutil.copytree(SONGS/alias,backup/alias,dirs_exist_ok=True)

    for alias,canonical in ALIASES.items():
        source_dir=SONGS/alias
        if not source_dir.exists(): continue
        dest_dir=SONGS/canonical
        dest_dir.mkdir(parents=True,exist_ok=True)
        for source in sorted((p for p in source_dir.rglob("*") if p.is_file()),key=lambda p:p.as_posix().casefold()):
            if generated_note(source):
                continue
            rel=source.relative_to(source_dir)
            dest=dest_dir/rel
            dest.parent.mkdir(parents=True,exist_ok=True)
            chosen=unique_destination(dest,alias,source)
            if chosen==dest and dest.exists() and source.suffix.lower() in AUDIO_EXTS and sha(dest)==sha(source):
                duplicate_files.append(f"{alias}/{rel} == {canonical}/{rel} (identical copy)")
                continue
            if chosen.exists() and chosen.is_file() and sha(chosen)==sha(source):
                duplicate_files.append(f"{alias}/{rel} == {chosen.relative_to(SONGS)} (identical copy)")
                continue
            shutil.move(str(source),str(chosen))
            changed.append(f"{alias}/{rel} -> {chosen.relative_to(SONGS)}")
        # Alias source has been backed up; remove generated notes and the now-merged duplicate directory.
        try:
            shutil.rmtree(source_dir)
            notes.append(f"Removed duplicate folder: songs/{alias}/ -> songs/{canonical}/")
        except OSError as exc:
            untouched.append(f"Could not fully remove songs/{alias}: {exc}")

    for scene in CANONICAL:
        (SONGS/scene).mkdir(parents=True,exist_ok=True)

    loose=[p.name for p in SONGS.iterdir() if p.is_file() and p.suffix.lower() in AUDIO_EXTS]
    report=[]
    report.append("V17 SONG FOLDER CONSOLIDATION REPORT")
    report.append(f"Backup location: {backup if existing else 'No alias folders needed backup'}")
    report.append(f"Legacy folders merged: {len(notes)}")
    report.append(f"Files moved/kept: {len(changed)}")
    report.append(f"Identical audio duplicates skipped: {len(duplicate_files)}")
    report.append("\nMOVED FILES:")
    report.extend(changed or ["(none)"])
    report.append("\nIDENTICAL DUPLICATES:")
    report.extend(duplicate_files or ["(none)"])
    report.append("\nLOOSE AUDIO FILES UNDER songs/ (not assigned to a scene):")
    report.extend(loose or ["(none)"])
    report.append("\nWARNINGS:")
    report.extend(untouched or ["(none)"])
    report_path=ROOT/"SONG_FOLDER_CONSOLIDATION_REPORT.txt"
    report_path.write_text("\n".join(report)+"\n",encoding="utf-8")

    print("\nSONG FOLDER CONSOLIDATION")
    for line in notes: print("  "+line)
    print(f"\nFiles moved: {len(changed)} | Identical duplicate tracks skipped: {len(duplicate_files)}")
    if existing: print(f"Backup created outside the project: {backup}")
    if loose:
        print("\nWARNING: These audio files are loose under songs/ and will NOT play until you move them into a scene folder:")
        for name in loose: print("  - "+name)
    if untouched:
        print("\nWarnings:")
        for line in untouched: print("  - "+line)

    builder=ROOT/"tools"/"build_manifest.py"
    if builder.exists():
        proc=subprocess.run([sys.executable,str(builder)],cwd=ROOT)
        if proc.returncode:
            print("Manifest rebuild failed; see error above."); return proc.returncode
    print("\nDone. Only the canonical scene folders remain. See SONG_FOLDER_CONSOLIDATION_REPORT.txt.")
    return 0

if __name__=="__main__": raise SystemExit(main())
