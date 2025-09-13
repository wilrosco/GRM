import React from 'react';
import FileUploader from './components/FileUploader/FileUploader';
import PartnerSelector from './components/PartnerSelector/PartnerSelector';
import DateSelector from './components/DateSelector/DateSelector';
import ContractsGrid from './components/ContractsGrid/ContractsGrid';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import useGrmStore from './store/useGrmStore';
import './App.css'; 

const App: React.FC = () => {
  const {
    musicText,
    partnerText,
    partners,
    selectedPartner,
    date,
    contracts,
    error,
    setMusicText,
    setPartnerText,
    setSelectedPartner,
    setDate,
    consultContracts,
  } = useGrmStore();

  const handleConsult = async () => {
    await consultContracts();
  };

  return (
    <div className="app-container">
      <h1>Global Rights Management (GRM) - Recklass Rekkids</h1>

      <div className="form-container">
        <FileUploader label="Music Contracts" onFileLoaded={setMusicText} />
        <FileUploader label="Partner Contracts" onFileLoaded={setPartnerText} />
        <PartnerSelector
          partners={partners}
          value={selectedPartner}
          onChange={setSelectedPartner}
        />
        <DateSelector value={date} onChange={setDate} />
        <button className="consult-btn" onClick={handleConsult}>
          Consult contracts
        </button>
        <ErrorMessage error={error} />
      </div>

      <ContractsGrid contracts={contracts} />
    </div>
  );
};

export default App;
