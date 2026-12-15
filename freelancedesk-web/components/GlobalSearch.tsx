import React from 'react'

interface GlobalSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeHolder?: string; 
}

const Search = ({value, onChange, placeHolder= 'Cerca'}: GlobalSearchProps) => {

  return (
    <>
      <div className='py-4'>
        <input 
        type='search' 
        value={value}
        onChange={(e) => onChange(e.target.value.toLowerCase())}
        placeholder={placeHolder}
        className='w-80 border border-black/30 rounded bg-white text-black p-1' />
      </div>
    </>
  )
}

export default Search
