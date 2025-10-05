// src/components/Pagination.js
import React from 'react';

const Pagination = ({ page, pages, onPageChange }) => {
    if (pages <= 1) return null;

    return (
        <div className="pagination">
            <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
                &laquo;
            </button>
            {[...Array(pages).keys()].map(x => (
                <button
                    key={x + 1}
                    className={x + 1 === page ? 'active' : ''}
                    onClick={() => onPageChange(x + 1)}
                >
                    {x + 1}
                </button>
            ))}
            <button onClick={() => onPageChange(page + 1)} disabled={page === pages}>
                &raquo;
            </button>
        </div>
    );
};

export default Pagination;