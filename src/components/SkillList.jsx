function SkillList({ skills, onSkillsChange }) {
  async function deleteSkill(id) {
    const response = await fetch(`/api/skills/${id}`, { method: "DELETE" });

    if (response.ok) {
      const data = await response.json();
      onSkillsChange(data);
    }
  }

  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill.id}>
          {skill.name}{" "}
          <button onClick={() => deleteSkill(skill.id)}>✕</button>
        </li>
      ))}
    </ul>
  );
}

export default SkillList;