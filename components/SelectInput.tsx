import React from 'react';

interface SelectInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  color: string;
}

const SelectInput: React.FC<SelectInputProps> = ({ label, name, value, onChange, options, color }) => {
  return (
    <div>
      <label htmlFor={name} className="flex items-center gap-3 text-md font-semibold text-gray-800 mb-2">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl appearance-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 outline-none transition duration-200 text-gray-800"
          aria-label={label}
        >
          <option value="" disabled className="text-gray-400">
            Choose {label.toLowerCase()}...
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-gray-800">
              {option}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
          <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SelectInput;