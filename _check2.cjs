const fs = require("fs");
const path = require("path");
const dir = "D:\\Englishc3\\src\\content\\anh9";
const files = fs.readdirSync(dir).filter(f => f.endsWith(".json") && f.startsWith("anh9-unit-") && !f.includes("review"));
files.forEach(f => {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8"));
  const sl = data.lessons[0].sub_lessons;
  if (!sl) { console.log(f + ": NO sub_lessons"); return; }
  const p1 = sl.find(s => s.id === "p1-vocabulary");
  if (p1) {
    const e = p1.content.exercises || [];
    console.log(f.split(".")[0] + ": p1-vocabulary exercises=" + e.length);
  } else {
    console.log(f.split(".")[0] + ": NO p1-vocabulary");
  }
});
