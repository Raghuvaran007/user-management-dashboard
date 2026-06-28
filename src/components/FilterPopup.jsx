import { useEffect, useState } from 'react';
import { DEPARTMENTS, EMPTY_FILTERS } from '../utils/constants';

export default function FilterPopup({ isOpen, filters, onApply, onClose }) {
  const [draftFilters, setDraftFilters] = useState(filters);

  useEffect(() => {
    if (isOpen) {
      setDraftFilters(filters);
    }
  }, [filters, isOpen]);

  if (!isOpen) {
    return null;
  }

  const updateFilter = (field, value) => {
    setDraftFilters((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <aside className="modal-panel compact-modal" role="dialog" aria-modal="true" aria-labelledby="filter-title">
        <div className="modal-header">
          <h2 id="filter-title">Filter users</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close filters">
            x
          </button>
        </div>

        <div className="form-grid">
          <label>
            First name
            <input value={draftFilters.firstName} onChange={(event) => updateFilter('firstName', event.target.value)} />
          </label>
          <label>
            Last name
            <input value={draftFilters.lastName} onChange={(event) => updateFilter('lastName', event.target.value)} />
          </label>
          <label>
            Email
            <input value={draftFilters.email} onChange={(event) => updateFilter('email', event.target.value)} />
          </label>
          <label>
            Department
            <select value={draftFilters.department} onChange={(event) => updateFilter('department', event.target.value)}>
              <option value="">Any department</option>
              {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={() => setDraftFilters(EMPTY_FILTERS)}>
            Clear
          </button>
          <button className="secondary-button" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" type="button" onClick={() => onApply(draftFilters)}>
            Apply Filters
          </button>
        </div>
      </aside>
    </div>
  );
}
