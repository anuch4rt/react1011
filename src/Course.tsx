import { useState } from "react";

type Subject = {
  name: string;
  grade: string;
};

const gradePoint: Record<string, number> = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D+": 1.5,
  "D": 1.0,
  "F": 0,
  "W": 0,
};

function SubjectGradeList() {
  const [subject, setSubject] = useState<string>(""); // ชื่อวิชา
  const [grade, setGrade] = useState<string>("A");    // เกรด
  const [subjects, setSubjects] = useState<Subject[]>([]); // รายวิชาทั้งหมด
  const [gpa, setGpa] = useState<number | null>(null);

  const addSubject = () => {
    if (subject.trim() === "") return;
    setSubjects([...subjects, { name: subject, grade }]);
    setSubject("");
    setGrade("A");
  };

  const deleteSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    const validSubjects = subjects.filter(s => s.grade !== "W");
    if (validSubjects.length === 0) {
      setGpa(0);
      return;
    }
    const total = validSubjects.reduce((sum, s) => sum + (gradePoint[s.grade] ?? 0), 0);
    setGpa(total / validSubjects.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My Course</h1>
      <input
        type="text"
        value={subject}
        onChange={e => setSubject(e.target.value)}
        placeholder="ชื่อวิชา"
      />
      <select value={grade} onChange={e => setGrade(e.target.value)}>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
        <option value="W">W</option>
      </select>
      <button onClick={addSubject}>เพิ่มรายวิชา</button>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {subjects.map((s, index) => (
          <li key={index} style={{ margin: "5px 0", color: s.grade === "F" ? "red" : undefined }}>
            {s.name} - {s.grade}
            <button
              onClick={() => deleteSubject(index)}
              style={{ marginLeft: 10, color: "red" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>
      <button onClick={calculateGPA}>คำนวณ GPA</button>
      {gpa !== null && <div>GPA: {gpa.toFixed(2)}</div>}
    </div>
  );
}

export default SubjectGradeList;