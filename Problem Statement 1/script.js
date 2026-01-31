const students = [
  { name: "John Doe", marks: 85 },
  { name: "Jane Smith", marks: 92 },
  { name: "Bob Johnson", marks: 78 },
];
const colors = ["lightblue", "lightgreen", "lightyellow"];

document.getElementById("container").innerHTML = `
<ul>
    ${students
      .map(
        (student, index) => `
        <li style="background-color: ${colors[index]}">${student.name} – ${student.marks}</li>
    `,
      )
      .join("")}
</ul>
`;
