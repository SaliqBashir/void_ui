import React from 'react';

export const Pagination = ({ pages, currentPage }) => {
  return (
    <nav aria-label="Page navigation">
      <ul className="pagination-void">
        <li className="page-item-void">
          <a className="page-link-void" href="#" aria-label="Previous">
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>
        {pages.map(page => (
          <li key={page} className={`page-item-void ${page === currentPage ? 'active' : ''}`}>
            <a className="page-link-void" href="#">{page}</a>
          </li>
        ))}
        <li className="page-item-void">
          <a className="page-link-void" href="#" aria-label="Next">
            <span aria-hidden="true">&raquo;</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};
