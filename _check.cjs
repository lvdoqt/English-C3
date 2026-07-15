const fs = require("fs");
const path = require("path");
const file = "D:\\Englishc3\\src\\content\\anh9\\anh9-unit-1-local-community.json";
const data = JSON.parse(fs.readFileSync(file, "utf-8"));
const sl = data.lessons[0].sub_lessons;
sl.forEach(s => {
  const t = s.content.theory;
  const e = s.content.exercises || [];
  console.log(s.id + ": sections=" + t.sections.length + " title=" + t.title.replace(/"/g,"").substring(0,50) + " exercises=" + e.length);
});
