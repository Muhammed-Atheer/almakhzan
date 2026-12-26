"""يجمع ملفات src في صفحة واحدة اسمها index.html

التشغيل: python3 build.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"

# الترتيب مهم: كل الملفات تعمل في نطاق واحد، وكل ملف يستعمل ما قبله
ORDER = """
    engine/util
    engine/lang
    content/data
    engine/levels
    art/people
    art/gear
    art/room
    art/rooms-07-12-15
    art/room-parts
    art/rooms
    art/things
    art/light
    engine/audio
    engine/stage
    screens/night
    engine/kit
    screens/morning
    engine/events
    content/hazards/00-training
    content/hazards/02-paper
    content/hazards/03-clothing
    content/hazards/04-produce
    content/hazards/05-lumber
    content/hazards/06-glass
    content/hazards/07-cold-storage
    content/hazards/08-tires
    content/hazards/09-electronics
    content/hazards/10-construction
    content/hazards/11-medicine
    content/hazards/12-chemicals
    content/hazards/13-grain
    content/hazards/14-fuel
    content/hazards/15-port
    content/instructions
    art/lessons
    art/lessons-01-17
    art/lessons-18-34
    screens/instructions
    screens/training
    screens/notebook
    content/en/interface
    content/en/hazards-01-05
    content/en/hazards-06-10
    content/en/hazards-11-15
    screens/locker
    screens/control-room
    engine/input
    engine/main
""".split()

page = (SRC / "template.html").read_text(encoding="utf-8")
code = "\n".join((SRC / f"{name}.js").read_text(encoding="utf-8").rstrip() for name in ORDER)
style = (SRC / "style.css").read_text(encoding="utf-8").rstrip()

for mark, text in (("/*STYLE*/", style), ("/*CODE*/", code)):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, text)

(ROOT / "index.html").write_text(page, encoding="utf-8")
print(f"index.html: {len(ORDER)} files, {len(page):,} characters")
