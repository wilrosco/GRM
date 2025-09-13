import React from "react";
interface FileUploaderProps {
  label: string;
  onFileLoaded: (content: string) => void;
}
const FileUploader: React.FC<FileUploaderProps> = ({ label, onFileLoaded }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev: ProgressEvent<FileReader>) => {
      if (typeof ev.target?.result === "string") {
        onFileLoaded(ev.target.result);
      }
    };
    reader.readAsText(file);
  };
  return (
    <div>
      {" "}
      <label>{label}: </label>{" "}
      <input type="file" accept=".txt" onChange={handleChange} />{" "}
    </div>
  );
};
export default FileUploader;
