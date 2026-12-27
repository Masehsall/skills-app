import { useState } from "react";

function SkillForm({ onSkillsChange }) {
  const [newSkill, setNewSkill] = useState("");
  const [message, setMessage] = useState("");

  async function addSkill(event) {
    event.preventDefault();

    const response = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: newSkill }),
    });
    const data = await response.json();

    if (response.ok) {
      onSkillsChange(data);
      setNewSkill("");
      setMessage("Skill added!");
    } else {
      setMessage(data.error);
    }
  }

  return (
    <form onSubmit={addSkill}>
      <input
        value={newSkill}
        onChange={(event) => setNewSkill(event.target.value)}
        placeholder="e.g. React"
      />
      <button type="submit">Add</button>
      <p>{message}</p>
    </form>
  );
}

export default SkillForm;