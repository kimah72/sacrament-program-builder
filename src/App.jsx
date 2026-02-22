import { useState } from "react";
import ProgramForm from "./components/ProgramForm";
import ProgramPreview from "./components/ProgramPreview";
import "./App.css";

const emptyProgram = {
  wardName: "",
  date: "",
  presiding: "",
  conducting: "",
  openingHymn: "",
  openingPrayer: "",
  sacramentHymn: "",
  closingHymn: "",
  closingPrayer: "",
  announcements: ""
};

function App() {
  const [program, setProgram] = useState(emptyProgram);
  const [speakers, setSpeakers] = useState([]);

  function handleProgramChange(field, value) {
    setProgram(prev => ({ ...prev, [field]: value }));
  }

  function handleAddSpeaker() {
    setSpeakers(prev => [...prev, { name: "", topic: "" }]);
  }

  function handleUpdateSpeaker(index, field, value) {
    setSpeakers((prev) => 
      prev.map((speaker, i) => 
        i === index ? { ...speaker, [field]: value } : speaker
      )
    );
  }

  function handleRemoveSpeaker(index) {
    setSpeakers(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="container-fluid py-4">
      <h1 className="text-center mb-4">Sacrament Meeting Program Builder</h1>
      <div className="row g-4">
        <div className="col-md-6 panel">
          <ProgramForm
            program={program}
            speakers={speakers}
            onProgramChange={handleProgramChange}
            onAddSpeaker={handleAddSpeaker}
            onUpdateSpeaker={handleUpdateSpeaker}
            onRemoveSpeaker={handleRemoveSpeaker}
          />
        </div>
        <div className="col-md-6 panel">
          <ProgramPreview program={program} speakers={speakers} />
        </div>
      </div>
    </div>
  );
}

export default App;