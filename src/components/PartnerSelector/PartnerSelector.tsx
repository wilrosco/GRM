import React from "react";
interface PartnerSelectorProps {
  partners: string[];
  value: string;
  onChange: (partner: string) => void;
}
const PartnerSelector: React.FC<PartnerSelectorProps> = ({
  partners,
  value,
  onChange,
}) => {
  return (
    <div>
      {" "}
      <label>Distribution Partner: </label>{" "}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {" "}
        <option value="">Select...</option>{" "}
        {partners.map((p) => (
          <option key={p} value={p}>
            {" "}
            {p}{" "}
          </option>
        ))}{" "}
      </select>{" "}
    </div>
  );
};
export default PartnerSelector;
