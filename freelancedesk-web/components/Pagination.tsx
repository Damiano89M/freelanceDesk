import React from 'react'

interface PaginationProps {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
    total: number;
    disabled: boolean;
}

const Pagination = ({currentPage, lastPage, onPageChange}: PaginationProps) => {
    if(lastPage <= 1) return null;
  return (
    <>
      <div className='w-full flex justify-between text-black mt-2 '>
        <button className={`p-1 px-4 rounded text-white hover:shadow-lg ${currentPage === 1 ? 'cursor-not-allowed bg-[#16213e]/60' : 'cursor-pointer bg-[#16213e]'}`} disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1 )}>Prev</button>
        <span>{currentPage} di {lastPage}</span>
        <button className={`p-1 px-4 rounded text-white hover:shadow-lg ${currentPage === lastPage ? 'cursor-not-allowed bg-[#16213e]/60' : 'cursor-pointer bg-[#16213e]'}`} disabled={currentPage === lastPage} onClick={() => onPageChange(currentPage + 1 )}>Next</button>
      </div>
    </>
  )
}

export default Pagination
