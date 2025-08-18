import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CreateRadiologyRequest = () => {
  const [formData, setFormData] = useState({
    test: '', 
    patient: '', 
    clinical_notes: '',
    requested_by: '',
    status: 'pending'
  });

  const [radiologyTests, setRadiologyTests] = useState([]);
  const [users, setUsers] = useState([]); 
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState('');

  const statusChoices = [
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/radiologyapi/rtest/')
      .then(res => setRadiologyTests(res.data))
      .catch(err => console.error('Error fetching radiology tests:', err));

    axios.get('http://127.0.0.1:8000/accountapi/user/')
      .then(res => setUsers(res.data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  const handleChange = (e) => {
    if (e && e.target) {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));

      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ''
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const token = localStorage.getItem('token');
      
      const dataToSend = {
        test: formData.test,
        patient: formData.patient,
        clinical_notes: formData.clinical_notes,
        requested_by: formData.requested_by,
        status: formData.status
      };

      const response = await axios.post(
        'http://127.0.0.1:8000/radiologyapi/request/',
        dataToSend, 
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Radiology request creation successful:', response.data);
      setSubmitMessage('Radiology request created successfully!');
      setSubmitMessageType('success');

      setFormData({
        test: '',
        patient: '',
        clinical_notes: '',
        requested_by: '',
        status: 'pending'
      });
      setErrors({});
    } catch (error) {
      console.error('Radiology request creation failed:', error);
      if (error.response) {
        if (error.response.status === 400) {
          const serverErrors = error.response.data;
          setErrors(serverErrors);
          setSubmitMessage('Please fix the errors below');
          setSubmitMessageType('error');
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
          setSubmitMessageType('error');
        } else {
          setSubmitMessage('Radiology request creation failed. Please try again.');
          setSubmitMessageType('error');
        }
      } else {
        setSubmitMessage('Network error. Please check your connection and try again.');
        setSubmitMessageType('error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      
            
            <h2 className="mb-4">Create New Radiology Request</h2>

            {/* Submit Message Alert */}
            {submitMessage && (
              <div className={`alert ${submitMessageType === 'success' ? 'alert-success' : 'alert-danger'} mb-3`}>
                {submitMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row gx-4">
                {/* Patient Field */}
                <div className="col-xxl-6 col-lg-6 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="patient">Patient <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="ri-user-line"></i>
                      </span>
                      <select
                        id="patient"
                        name="patient"
                        value={formData.patient || ''}
                        onChange={handleChange}
                        className={`form-select ${errors.patient ? 'is-invalid' : ''}`}
                        required
                      >
                        <option value="">Select Patient</option>
                        {users.map(user => (
                          <option key={user.id} value={user.id}>
                            {user.user?.first_name && user.user?.last_name
                              ? `${user.user.first_name} ${user.user.last_name}`
                              : user.user?.username || user.username || `User ID: ${user.id}`}
                          </option>
                        ))}
                      </select>
                      {errors.patient && <div className="invalid-feedback">{errors.patient}</div>}
                    </div>
                  </div>
                </div>

                {/* Radiology Test Field */}
                <div className="col-xxl-6 col-lg-6 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="test">Radiology Test <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="ri-hospital-line"></i>
                      </span>
                      <select
                        id="test"
                        name="test"
                        value={formData.test || ''}
                        onChange={handleChange}
                        className={`form-select ${errors.test ? 'is-invalid' : ''}`}
                        required
                      >
                        <option value="">Select Test</option>
                        {radiologyTests.map(test => (
                          <option key={test.id} value={test.id}>
                            {test.title} - #{test.cost}
                          </option>
                        ))}
                      </select>
                      {errors.test && <div className="invalid-feedback">{errors.test}</div>}
                    </div>
                  </div>
                </div>

                {/* Requested By Field */}
                <div className="col-xxl-6 col-lg-6 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="requested_by">Requested By <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="ri-stethoscope-line"></i>
                      </span>
                      <select
                        id="requested_by"
                        name="requested_by"
                        value={formData.requested_by || ''}
                        onChange={handleChange}
                        className={`form-select ${errors.requested_by ? 'is-invalid' : ''}`}
                        required
                      >
                        <option value="">Select User</option>
                        {users.map(user => (
                          <option key={user.id} value={user.id}>
                            {user.user?.first_name && user.user?.last_name
                              ? `${user.user.first_name} ${user.user.last_name}`
                              : user.user?.username || user.username || `User ID: ${user.id}`}
                          </option>
                        ))}
                      </select>
                      {errors.requested_by && <div className="invalid-feedback">{errors.requested_by}</div>}
                    </div>
                  </div>
                </div>

                {/* Status Field */}
                <div className="col-xxl-6 col-lg-6 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="status">Status <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="ri-check-line"></i>
                      </span>
                      <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                        required
                      >
                        {statusChoices.map(choice => (
                          <option key={choice.value} value={choice.value}>
                            {choice.label}
                          </option>
                        ))}
                      </select>
                      {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                    </div>
                  </div>
                </div>

                {/* Clinical Notes Field */}
                <div className="col-xxl-12 col-lg-12 col-sm-12">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="clinical_notes">Clinical Notes</label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="ri-file-text-line"></i>
                      </span>
                      <textarea
                        id="clinical_notes"
                        name="clinical_notes"
                        value={formData.clinical_notes}
                        onChange={handleChange}
                        placeholder="Enter clinical notes (optional)"
                        className={`form-control ${errors.clinical_notes ? 'is-invalid' : ''}`}
                        rows="4"
                      />
                      {errors.clinical_notes && <div className="invalid-feedback">{errors.clinical_notes}</div>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="d-flex justify-content-center mt-4">
                <button
                  type="submit"
                  className="btn btn-success btn-lg"
                  disabled={isSubmitting}
                  style={{ minWidth: '220px' }}
                >
                  {isSubmitting ? 'Creating Request...' : 'Create Radiology Request'}
                </button>
              </div>
            </form>
          </div>
  );
};

export default CreateRadiologyRequest;