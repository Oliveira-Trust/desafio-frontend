import { PaginationProps } from "../types/pagination";
import chevronRight from '../assets/chevron_right.svg';
import chevronLeft from '../assets/chevron_left.svg';
import React from 'react';

const Pagination = ({first, last, items, onPageChange}: PaginationProps) => {

  return (
    <div className="pagination">
      <p className="pagination-amount">{items} registros</p>
        <ul className="pagination-index">
          <li></li>
          {
           Array.from({ length: last - first + 1 }, (_, i) => {
            const page = first + i;
            return (
              <li key={page} onClick={() => onPageChange(page)} className={`page-item ${page === first ? 'bg-azul text-white' : 'bg-white text-azul'}`}>{page}</li>
            )
           })
          }
        </ul>
    </div>
  )
}

export default Pagination;