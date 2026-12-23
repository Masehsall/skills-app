import { useState, useEffect } from "react";

function App() {
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [message, setMessage] = useState("");

  // Load skills when the page opens
  useEffect(() => {
    async function loadSkills() {
      const response = await fetch("/api/skills");
      const data = await response.json();
      setSkills(data);
    }
    loadSkills();
  }, []);

  // Send a new skill to the server
  async function addSkill(event) {
    event.preventDefault();

    const response = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: newSkill }),
    });
    const data = await response.json();

    if (response.ok) {
      setSkills(data);
      setNewSkill("");
      setMessage("Skill added!");
    } else {
      setMessage(data.error);
    }
  }

  return (
    <div>
      <h1>My Skills</h1>

      <form onSubmit={addSkill}>
        <input
          value={newSkill}
          onChange={(event) => setNewSkill(event.target.value)}
          placeholder="e.g. React"
        />
        <button type="submit">Add</button>
      </form>
      <p>{message}</p>

      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;