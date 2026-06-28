import { useEffect, useState } from 'react';
import { DEPARTMENTS } from '../utils/constants';
import { validateUserForm } from '../utils/validators';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  department: ''
};

export default function UserForm({ isOpen, mode, user, onClose, onSubmit }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setFormData(user || INITIAL_FORM);
    setErrors({});
    setIsSubmitting(false);
  }, [isOpen, user]);

  if (!isOpen) {
    return null;
  }

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateUserForm(formData);

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    const succeeded = await onSubmit({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      department: formData.department.trim()
    });
    setIsSubmitting(false);

    if (succeeded) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
        <div className="modal-header">
          <h2 id="user-form-title">{mode === 'edit' ? 'Edit user' : 'Add user'}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close form">
            x
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              First name
              <input
                value={formData.firstName}
                onChange={(event) => updateField('firstName', event.target.value)}
                aria-invalid={Boolean(errors.firstName)}
              />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </label>

            <label>
              Last name
              <input
                value={formData.lastName}
                onChange={(event) => updateField('lastName', event.target.value)}
                aria-invalid={Boolean(errors.lastName)}
              />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </label>

            <label>
              Email
              <input
                type="email"
                value={formData.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>

            <label>
              Department
              <select
                value={formData.department}
                onChange={(event) => updateField('department', event.target.value)}
                aria-invalid={Boolean(errors.department)}
              >
                <option value="">Select a department</option>
                {DEPARTMENTS.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </label>
          </div>

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
