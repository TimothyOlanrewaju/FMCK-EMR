import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StaffRegistration = ({ baseURL }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    other_name: '',
    username: '',
    email: '',
    date_of_birth: '',
    occupation: '',
    gender: '',
    marital_status: '',
    religion: '',
    user_category: ''
  });

  const [genders, setGenders] = useState([]);
  const [maritalStatuses, setMaritalStatuses] = useState([]);
  const [religions, setReligions] = useState([]);
  const [userCategories, setUserCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState('');

  useEffect(() => {
    // Dynamically fetch dropdown data from APIs
    const apiBase = baseURL || 'http://127.0.0.1:8000';

    axios.get(`${apiBase}/accountapi/gender/`)
      .then(res => setGenders(res.data))
      .catch(err => console.error('Error fetching genders:', err));

    axios.get(`${apiBase}/accountapi/marital_status`)
      .then(res => setMaritalStatuses(res.data))
      .catch(err => console.error('Error fetching marital statuses:', err));

    axios.get(`${apiBase}/accountapi/religion/`)
      .then(res => setReligions(res.data))
      .catch(err => console.error('Error fetching religions:', err));

    axios.get(`${apiBase}/accountapi/usergroup/`)
      .then(res => setUserCategories(res.data))
      .catch(err => console.error('Error fetching user categories:', err));
  }, [baseURL]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }
    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Last name is required';
    }
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.date_of_birth) {
      newErrors.date_of_birth = 'Date of birth is required';
    }
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    if (!formData.marital_status) {
      newErrors.marital_status = 'Marital status is required';
    }
    if (!formData.user_category) {
      newErrors.user_category = 'User category is required';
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

      // Clear specific field error when user starts typing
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

      const payload = {
        user: {
          first_name: formData.first_name,
          last_name: formData.last_name,
          other_name: formData.other_name,
          username: formData.username,
          date_of_birth: formData.date_of_birth,
          occupation: formData.occupation,
          email: formData.email,
          password: 'pass', 
        },
        gender: formData.gender,
        marital_status: formData.marital_status,
        religion: formData.religion,
        user_category: formData.user_category,
      };

      const response = await axios.post(
        `${apiBase}/accountapi/user/`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,   
          }
        }
      );

      console.log('Registration successful:', response.data);
      setSubmitMessage('Registration successful!');
      setSubmitMessageType('success');
      
      // Reset form after successful submission
      setFormData({
        first_name: '',
        last_name: '',
        other_name: '',
        username: '',
        email: '',
        date_of_birth: '',
        occupation: '',
        gender: '',
        marital_status: '',
        religion: '',
        user_category: ''
      });
      setErrors({});

    } catch (error) {
      console.error('Registration failed:', {
        status: error.response?.status,
        data: error.response?.data,
      });
      
      if (error.response?.status === 400) {
        const serverErrors = error.response.data;
        setErrors(serverErrors);
        setSubmitMessage('Please fix the errors below');
        setSubmitMessageType('error');
      } else if (error.response?.status === 401) {
        setSubmitMessage('Authentication failed. Please login again.');
        setSubmitMessageType('error');
      } else {
        setSubmitMessage('Registration failed. Please try again.');
        setSubmitMessageType('error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Navigation Links */}
      <div className="mb-3">
        <a href="/forms/random-form" className="btn btn-link">Register Patient</a> | 
        <a href="/forms/encounter" className="btn btn-link">Go to Encounter</a> | 
        <a href="/forms/radiology" className="btn btn-link">Go to Radiology</a> | 
        <a href="/forms/triage" className="btn btn-link">Go to Triage</a>
      </div>

      <h2 className="mb-4">Staff Registration</h2>

      {/* Submit Message Alert */}
      {submitMessage && (
        <div className={`alert ${submitMessageType === 'success' ? 'alert-success' : 'alert-danger'} mb-3`}>
          {submitMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row gx-4">
          {/* First Name */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="first_name">First Name <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-account-circle-line"></i>
                </span>
                <input 
                  type="text" 
                  className={`form-control ${errors.first_name ? 'is-invalid' : ''}`}
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="Enter First Name"
                  required
                />
                {errors.first_name && <div className="invalid-feedback">{errors.first_name}</div>}
              </div>
            </div>
          </div>

          {/* Last Name */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="last_name">Last Name <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-account-circle-line"></i>
                </span>
                <input 
                  type="text" 
                  className={`form-control ${errors.last_name ? 'is-invalid' : ''}`}
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Enter Last Name"
                  required
                />
                {errors.last_name && <div className="invalid-feedback">{errors.last_name}</div>}
              </div>
            </div>
          </div>

          {/* Other Name */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="other_name">Other Name</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-account-circle-line"></i>
                </span>
                <input 
                  type="text" 
                  className="form-control"
                  id="other_name"
                  name="other_name"
                  value={formData.other_name}
                  onChange={handleChange}
                  placeholder="Enter Other Name"
                />
              </div>
            </div>
          </div>

          {/* Username */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="username">Username <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-secure-payment-line"></i>
                </span>
                <input 
                  type="text" 
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Create Unique Username"
                  required
                />
                {errors.username && <div className="invalid-feedback">{errors.username}</div>}
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="email">Email ID <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-mail-open-line"></i>
                </span>
                <input 
                  type="email" 
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email ID"
                  required
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>
          </div>

          {/* Date of Birth */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="date_of_birth">Date of Birth <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-flower-line"></i>
                </span>
                <input 
                  type="date" 
                  className={`form-control ${errors.date_of_birth ? 'is-invalid' : ''}`}
                  id="date_of_birth"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  required
                />
                {errors.date_of_birth && <div className="invalid-feedback">{errors.date_of_birth}</div>}
              </div>
            </div>
          </div>

          {/* Occupation */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="occupation">Occupation</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-copper-diamond-line"></i>
                </span>
                <input 
                  type="text" 
                  className={`form-control ${errors.occupation ? 'is-invalid' : ''}`}
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="Enter Occupation"
                />
                {errors.occupation && <div className="invalid-feedback">{errors.occupation}</div>}
              </div>
            </div>
          </div>

          {/* Gender - Dynamically loaded radio buttons */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label">Gender <span className="text-danger">*</span></label>
              <div className="m-0">
                {genders.map(gender => (
                  <div className="form-check form-check-inline" key={gender.id}>
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="gender"
                      id={`gender${gender.id}`} 
                      value={gender.id}
                      checked={formData.gender == gender.id}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor={`gender${gender.id}`}>
                      {gender.title}
                    </label>
                  </div>
                ))}
              </div>
              {errors.gender && <div className="text-danger small">{errors.gender}</div>}
            </div>
          </div>

          {/* Marital Status - Dynamically loaded */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="marital_status">Marital Status <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-vip-crown-2-line"></i>
                </span>
                <select 
                  className={`form-select ${errors.marital_status ? 'is-invalid' : ''}`}
                  id="marital_status"
                  name="marital_status"
                  value={formData.marital_status}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Marital Status</option>
                  {maritalStatuses.map(ms => (
                    <option key={ms.id} value={ms.id}>{ms.title}</option>
                  ))}
                </select>
                {errors.marital_status && <div className="invalid-feedback">{errors.marital_status}</div>}
              </div>
            </div>
          </div>

          {/* Religion - Dynamically loaded */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="religion">Religion</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-vip-crown-2-line"></i>
                </span>
                <select 
                  className="form-select"
                  id="religion"
                  name="religion"
                  value={formData.religion}
                  onChange={handleChange}
                >
                  <option value="">Select Religion</option>
                  {religions.map(r => (
                    <option key={r.id} value={r.id}>{r.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* User Category - Dynamically loaded */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="user_category">Category <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-nft-line"></i>
                </span>
                <select 
                  className={`form-select ${errors.user_category ? 'is-invalid' : ''}`}
                  id="user_category"
                  name="user_category"
                  value={formData.user_category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {userCategories.map(uc => (
                    <option key={uc.id} value={uc.id}>{uc.title}</option>
                  ))}
                </select>
                {errors.user_category && <div className="invalid-feedback">{errors.user_category}</div>}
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
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StaffRegistration;