
import React from 'react';
import { Select, SelectProps } from '../ui/Select';

interface FilterSelectProps extends SelectProps {
  label: string;
  options: { value: string; label: string }[];
}

const FilterSelect: React.FC<FilterSelectProps> = ({ label, options, ...props }) => {
  return (
    <div>
      <label htmlFor={props.id || props.name} className="text-sm font-medium">{label}</label>
      <Select {...props}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  );
};

export default FilterSelect;
