import { useState, useEffect } from "react";
import SkillForm from "./components/SkillForm";
import SkillList from "./components/SkillList";

function App() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    async function loadSkills() {
      const response = await fetch("/api/skills");
      const data = await response.json();
      setSkills(data);
    }
    loadSkills();
  }, []);

  return (
    <div>
      <h1>My Skills</h1>
      <SkillForm onSkillsChange={setSkills} />
      <SkillList skills={skills} onSkillsChange={setSkills} />
    </div>
  );
}

export default App;