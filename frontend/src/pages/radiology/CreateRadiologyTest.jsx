import React, { useState } from 'react';
import axios from 'axios';

const CreateRadiologyTest = ({ baseURL }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cost: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState('');

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.cost.trim()) {
      newErrors.cost = 'Cost is required';
    } else if (isNaN(formData.cost) || parseFloat(formData.cost) < 0) {
      newErrors.cost = 'Cost must be a valid positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    if (e && e.target) {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));

      // Clear error for this field when user starts typing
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
    
    if (!validateForm()) {
      setSubmitMessage('Please fix the errors below');
      setSubmitMessageType('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const token = localStorage.getItem('token');
      const apiBase = baseURL || 'http://127.0.0.1:8000';
      const formDataToSend = new FormData();

      Object.keys(formData).forEach(key => {
        if (formData[key] !== '' && formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await axios.post(
        `${apiBase}/radiologyapi/rtest/`,
        formDataToSend,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Radiology test creation successful:', response.data);
      setSubmitMessage('Radiology test created successfully!');
      setSubmitMessageType('success');

      // Reset form
      setFormData({
        title: '',
        description: '',
        cost: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Radiology test creation failed:', error);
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
          setSubmitMessage('Radiology test creation failed. Please try again.');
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
      <h2 className="mb-4">Create New Radiology Test</h2>

      {/* Submit Message Alert */}
      {submitMessage && (
        <div className={`alert ${submitMessageType === 'success' ? 'alert-success' : 'alert-danger'} mb-3`}>
          {submitMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row gx-4">
          {/* Title */}
          <div className="col-xxl-6 col-lg-6 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="title">Title <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-account-circle-line"></i>
                </span>
                <input 
                  type="text" 
                  className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter test title"
                  required
                />
                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
              </div>
            </div>
          </div>

          {/* Cost */}
          <div className="col-xxl-6 col-lg-6 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="cost">Cost <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-secure-payment-line"></i>
                </span>
                <input 
                  type="number" 
                  className={`form-control ${errors.cost ? 'is-invalid' : ''}`}
                  id="cost"
                  name="cost"
                  value={formData.cost}
                  onChange={handleChange}
                  placeholder="Enter cost"
                  step="0.01"
                  min="0"
                  required
                />
                {errors.cost && <div className="invalid-feedback">{errors.cost}</div>}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="col-xxl-12 col-lg-12 col-sm-12">
            <div className="mb-3">
              <label className="form-label" htmlFor="description">Description</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-mail-open-line"></i>
                </span>
                <textarea 
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter test description (optional)"
                  rows="4"
                ></textarea>
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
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
            {isSubmitting ? 'Creating Test...' : 'Create Radiology Test'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRadiologyTest;