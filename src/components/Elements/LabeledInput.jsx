import React from 'react';
import Input from "./Input";

function LabeledInput(props) {
    const { label, id, ...rest } = props;
  return (
    <>
        <label htmlFor={id} className="block text-sm mb-2">
                {label}
        </label>    
       <input
  id={id}
  className="w-full border border-gray-400 rounded-md px-4 py-3 text-sm"
  {...rest}
/>

        
    </>
  )
}

export default LabeledInput;