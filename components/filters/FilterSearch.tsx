
import React from 'react';
import { Input, InputProps } from '../ui/Input';

interface FilterSearchProps extends InputProps {
  label: string;
}

const FilterSearch: React.FC<FilterSearchProps> = ({ label, ...props }) => {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <Input {...props} />
    </div>
  );
};

export default FilterSearch;
