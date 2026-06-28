import { PAGE_SIZE_OPTIONS } from '../utils/constants';
import { formatCountLabel } from '../utils/helpers';

export default function Pagination({ currentPage, pageSize, totalItems, onPageChange, onPageSizeChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <footer className="pagination-bar" aria-label="Pagination">
      <div>
        Showing <strong>{firstItem}-{lastItem}</strong> of <strong>{formatCountLabel(totalItems)}</strong>
      </div>

      <label className="page-size-control">
        Rows
        <select value={pageSize} onChange={(event) => onPageSizeChange(Number(event.target.value))}>
          {PAGE_SIZE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <div className="pager-buttons">
        <button
          className="secondary-button small"
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="secondary-button small"
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </footer>
  );
}
