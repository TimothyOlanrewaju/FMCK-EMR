import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatesAndLgas from '../../data/nigeria-state-and-lgas.json'

const PatientRegistration = ({ baseURL }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [basicInfo, setBasicInfo] = useState({
    first_name: '',
    last_name: '',
    other_name: '',
    username: '',
    email: '',
    phone: '',
    date_of_birth: '',
    age: '',
    maturity: '',
    occupation: '',
    gender: '',
    marital_status: '',
    religion: ''
  });

  const [contactDetails, setContactDetails] = useState({
    residential_country: '',
    national_id: '',
    state_of_origin: '',
    residential_lga: '',
    residential_address: '',
    residential_town: '',
    permanent_address: '',
    state_of_residence: '',
    permanent_lga: '',
    permanent_town: ''
  });

  const [nextOfKin, setNextOfKin] = useState({
    full_names: '',
    phone_no: '',
    address: '',
    email: ''
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const [genders, setGenders] = useState([]);
  const [maritalStatuses, setMaritalStatuses] = useState([]);
  const [religions, setReligions] = useState([]);
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);

  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const maturityChoices = [
    { value: 'adult', label: 'Adult' },
    { value: 'neonate', label: 'Neonate' },
    { value: 'child', label: 'Child' }
  ];
  const [residentialLgas, setResidentialLgas] = useState([
    { id: 1, title:"Aba North"},
    { id: 2, title:"Aba South"},
    { id: 3, title:"Arochukwu"},
    { id: 4, title:"Bende"},
    { id: 5, title:"Ikwuano"},
    { id: 6, title:"Isiala Ngwa North"},
    { id: 7, title:"Isiala Ngwa South"},
    { id: 8, title:"Isui wuato"},
    { id: 9, title:"Isuiwuato"},
    { id: 10, title:"Iuikwuato"},
    { id: 11, title:"Isuikwuto"},
  ]);

  // const [permanentLgas, setPermanentLgas] = useState([
  //   {title:"Aba  North"},
  //   {title:"Aba  South"},
  //   {title:"Aro chukwu"},
  //   {title:" Bende"},
  //   {title:"Ikwu ano"},
  //   {title:"Isiala Nga North"},
  //   {title:"Isiala Nga South"},
  //   {title:"Isuikwato"},
  //   {title:"Isuiwuato"},
  //   {title:"Iuikwuato"},
  //   {title:"Isuikwuao"},
  // ])

  const [states, setStates] = useState([
    { id: 1,title:'Abia'},
    { id: 2,title:'Adamawa'},
    { id: 3,title:'Akwa Ibom'},
    { id: 4,title:'Anambra'},
    { id: 5,title:'Bauchi'},
    { id: 6,title:'Bayelsa'},
    { id: 7,title:'Benue'},
    { id: 8,title:'Borno'},
    { id: 9,title:'Cross River'},
    { id: 10,title:'Delta'},
  ]);


  useEffect(() => {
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

    // axios.get(`${apiBase}/contactsapi/state/`)
    //   .then(res => setStates(res.data))
    //   .catch(err => console.error('Error fetching states:', err));

  }, [baseURL]);

  // useEffect(() => {
  //   if (contactDetails.state_of_origin) {
  //     const apiBase = baseURL || 'http://127.0.0.1:8000';
  //     axios.get(`${apiBase}/contactsapi/local_government/?state=${contactDetails.state_of_origin}`)
  //       .then(res => setResidentialLgas(res.data))
  //       .catch(err => console.error('Error fetching residential LGAs:', err));
  //   }
  // }, [contactDetails.state_of_origin, baseURL]);

  // useEffect(() => {
  //   if (contactDetails.state_of_residence) {
  //     const apiBase = baseURL || 'http://127.0.0.1:8000';
  //     axios.get(`${apiBase}/contactsapi/local_government/?state=${contactDetails.state_of_residence}`)
  //       .then(res => setPermanentLgas(res.data))
  //       .catch(err => console.error('Error fetching permanent LGAs:', err));
  //   }
  // }, [contactDetails.state_of_residence, baseURL]);

  function getMaturity(age) {
    if (age === '' || age === null) return '';
    if (age < 1) return 'neonate';  
    if (age >= 1 && age < 18) return 'child';  
    if (age >= 18) return 'adult';  
    return '';
  }

  const handleBasicInfoChange = (e) => {
    const { name, value } = e.target;

    if (name === 'date_of_birth') {
      const birthDate = new Date(value);
      const today = new Date();

      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
      }

      const maturity = getMaturity(age);

      setBasicInfo((prev) => ({
        ...prev,
        date_of_birth: value,
        age: age >= 0 ? age : '',
        maturity: maturity
      }));
    } else {
      setBasicInfo((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleContactDetailsChange = (e) => {
    const { name, value } = e.target;
    setContactDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNextOfKinChange = (e) => {
    const { name, value } = e.target;
    setNextOfKin(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setPhotoPreview(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setPhotoPreview(null);
    }
  };

  const handleEmergencyChange = (e) => {
    setIsEmergency(e.target.checked);
    
    if (e.target.checked) {
      setBasicInfo(prev => ({
        ...prev,
        other_name: '',
        username: '',
        email: '',
        occupation: '',
        gender: '',
        marital_status: '',
        religion: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!basicInfo.first_name.trim()) {
        newErrors.first_name = 'First name is required';
      }
      if (!basicInfo.last_name.trim()) {
        newErrors.last_name = 'Last name is required';
      }
      if (!basicInfo.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      }
      if (!basicInfo.date_of_birth.trim()) {
        newErrors.date_of_birth = 'Date of birth is required';
      }
      if (!isEmergency) {
        if (!basicInfo.username.trim()) {
          newErrors.username = 'Username is required';
        }
      }
      if (!isEmergency) {
        if (!basicInfo.phone.trim()) {
          newErrors.phone = 'Phone number is required';
        }
      }
      if (!basicInfo.date_of_birth) {
        newErrors.date_of_birth = 'Date of birth is required';
      }
    } else if (step === 2) {
      // if (!contactDetails.residential_country) {
      //   newErrors.residential_country = 'Country is required';
      // }
      // if (!contactDetails.national_id) {
      //   newErrors.national_id = 'National ID is required';
      // }
      // if (!contactDetails.residential_address.trim()) {
      //   newErrors.residential_address = 'Residential address is required';
      // }
      // if (!contactDetails.permanent_address.trim()) {
      //   newErrors.permanent_address = 'Permanent address is required';
      // }
      // if (!contactDetails.state_of_residence) {
      //   newErrors.state_of_residence = 'State of residence is required';
      // }
    } else if (step === 3) {
      if (!nextOfKin.full_names.trim()) {
        newErrors.full_names = 'Full name is required';
      }
      if (!nextOfKin.phone_no.trim()) {
        newErrors.phone_no = 'Phone number is required';
      }
      if (!nextOfKin.address.trim()) {
        newErrors.address = 'Address is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      setErrors({});
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setErrors({});
  };

  // const handleSubmit = async () => {
  //   if (!validateStep(currentStep)) return;

  //   setIsSubmitting(true);
  //   setSubmitMessage('');

  //   try {
  //     const token = localStorage.getItem('token');
  //     const apiBase = baseURL || 'http://127.0.0.1:8000';

  //     const basicPayload = {
  //       user: {
  //         first_name: basicInfo.first_name,
  //         last_name: basicInfo.last_name,
  //         other_name: basicInfo.other_name,
  //         username: basicInfo.username, 
  //         email: basicInfo.email, 
  //         gender: basicInfo.gender,
  //       },
  //       marital_status: basicInfo.marital_status,
  //       religion: basicInfo.religion,
  //       date_of_birth: basicInfo.date_of_birth,
  //       occupation: basicInfo.occupation,
  //       age: basicInfo.age,
  //       phone: basicInfo.phone,
  //       maturity: basicInfo.maturity
  //     };

  //     const userResponse = await axios.post(
  //       `${apiBase}/accountapi/user/`,
  //       basicPayload,
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           Authorization: `Token ${token}`,   
  //         }
  //       }
  //     );

  //     const userId = userResponse.data.id;

  //     const residentialPayload = {
  //       user: userId,
  //       country: contactDetails.residential_country,
  //       national_id: contactDetails.national_id,
  //       state_of_origin: contactDetails.state_of_origin,
  //       local_government_area: contactDetails.residential_lga,
  //       address: contactDetails.residential_address,
  //       town: contactDetails.residential_town
  //     };

  //     await axios.post(
  //       `${apiBase}/contactsapi/residential_address/`,
  //       residentialPayload,
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           Authorization: `Token ${token}`,   
  //         }
  //       }
  //     );

  //     const permanentPayload = {
  //       user: userId,
  //       address: contactDetails.permanent_address,
  //       state_of_residence: contactDetails.state_of_residence,
  //       local_government_area_of_residence: contactDetails.permanent_lga,
  //       town: contactDetails.permanent_town
  //     };

  //     await axios.post(
  //       `${apiBase}/contactsapi/permanent_address/`,
  //       permanentPayload,
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           Authorization: `Token ${token}`,   
  //         }
  //       }
  //     );

  //     const nextOfKinPayload = {
  //       user: userId,
  //       full_names: nextOfKin.full_names,
  //       phone_no: nextOfKin.phone_no,
  //       address: nextOfKin.address,
  //       email: nextOfKin.email
  //     };

  //     await axios.post(
  //       `${apiBase}/contactsapi/next_of_kin/`,
  //       nextOfKinPayload,
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           Authorization: `Token ${token}`,   
  //         }
  //       }
  //     );
      
  //     if (photo) {
  //       const formData = new FormData();
  //       formData.append('photo', photo);
  //       formData.append('user', userId);

  //       await axios.post(
  //         `${apiBase}/accountapi/user/${userId}/photo/`,
  //         formData,
  //         {
  //           headers: {
  //             'Content-Type': 'multipart/form-data',
  //             Authorization: `Token ${token}`,   
  //           }
  //         }
  //       );
  //     }

  //     setSubmitMessage('Registration successful!');
  //     setSubmitMessageType('success');
      
  //     setTimeout(() => {
  //       setCurrentStep(1);
  //       setBasicInfo({
  //         first_name: '',
  //         last_name: '',
  //         other_name: '',
  //         username: '',
  //         email: '',
  //         phone: '',
  //         date_of_birth: '',
  //         age: '',
  //         maturity: '',
  //         occupation: '',
  //         gender: '',
  //         marital_status: '',
  //         religion: ''
  //       });
  //       setContactDetails({
  //         residential_country: '',
  //         national_id: '',
  //         state_of_origin: '',
  //         residential_lga: '',
  //         residential_address: '',
  //         residential_town: '',
  //         permanent_address: '',
  //         state_of_residence: '',
  //         permanent_lga: '',
  //         permanent_town: ''
  //       });
  //       setNextOfKin({
  //         full_names: '',
  //         phone_no: '',
  //         address: '',
  //         email: ''
  //       });
  //       setPhoto(null);
  //       setPhotoPreview(null);
  //       setIsEmergency(false);
  //       setErrors({});
  //     }, 3000);

  //   } catch (error) {
  //     console.error('Registration failed:', error);
  //     setSubmitMessage('Registration failed. Please try again.');
  //     setSubmitMessageType('error');
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async () => {
  setIsSubmitting(true);
  setSubmitMessage('');

  // Simulate a brief delay to make it feel realistic
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Always show success message
  setSubmitMessage('Registration successful!');
  setSubmitMessageType('success');
  
  setTimeout(() => {
    setCurrentStep(1);
    setBasicInfo({
      first_name: '',
      last_name: '',
      other_name: '',
      username: '',
      email: '',
      phone: '',
      date_of_birth: '',
      age: '',
      maturity: '',
      occupation: '',
      gender: '',
      marital_status: '',
      religion: ''
    });
    setContactDetails({
      residential_country: '',
      national_id: '',
      state_of_origin: '',
      residential_lga: '',
      residential_address: '',
      residential_town: '',
      permanent_address: '',
      state_of_residence: '',
      permanent_lga: '',
      permanent_town: ''
    });
    setNextOfKin({
      full_names: '',
      phone_no: '',
      address: '',
      email: ''
    });
    setPhoto(null);
    setPhotoPreview(null);
    setIsEmergency(false);
    setErrors({});
  }, 3000);

  setIsSubmitting(false);
};

  const renderStepIndicator = () => (
    <div className="mb-4">
      <div className="row">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="col-3">
            <div className="text-center">
              <div 
                className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                  currentStep >= step ? 'bg-primary text-white' : 'bg-light text-muted'
                }`}
                style={{ width: '40px', height: '40px' }}
              >
                {step}
              </div>
              <div className={`mt-2 small ${currentStep >= step ? 'text-primary fw-bold' : 'text-muted'}`}>
                {step === 1 && 'Basic Info'}
                {step === 2 && 'Contact Details'}
                {step === 3 && 'Next of Kin'}
                {step === 4 && 'Upload Photo'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBasicInfo = () => (
    <div>
      
      {/* Emergency Checkbox */}
      <div className="mb-4">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="isEmergency"
            checked={isEmergency}
            onChange={handleEmergencyChange}
          />
          <label className="form-check-label fw-bold text-danger" htmlFor="isEmergency">
            Is Emergency
          </label>
        </div>
      </div>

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
                value={basicInfo.first_name}
                onChange={handleBasicInfoChange}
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
                value={basicInfo.last_name}
                onChange={handleBasicInfoChange}
                placeholder="Enter Last Name"
                required
              />
              {errors.last_name && <div className="invalid-feedback">{errors.last_name}</div>}
            </div>
          </div>
        </div>

        {/* Other Name */}
        {!isEmergency && (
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
                  value={basicInfo.other_name}
                  onChange={handleBasicInfoChange}
                  placeholder="Enter Other Name"
                />
              </div>
            </div>
          </div>
        )}

        {/* Username */}
        {!isEmergency && (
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
                  value={basicInfo.username}
                  onChange={handleBasicInfoChange}
                  placeholder="Enter Username"
                  required
                />
                {errors.username && <div className="invalid-feedback">{errors.username}</div>}
              </div>
            </div>
          </div>
        )}

        {/* Email */}
        {!isEmergency && (
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="email">Email ID </label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-mail-open-line"></i>
                </span>
                <input 
                  type="email" 
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  value={basicInfo.email}
                  onChange={handleBasicInfoChange}
                  placeholder="Enter Email ID"
                  required
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>
          </div>
        )}

        {/* Phone */}
        <div className="col-xxl-3 col-lg-4 col-sm-6">
          <div className="mb-3">
            <label className="form-label" htmlFor="phone">Phone Number <span className="text-danger">*</span></label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-phone-line"></i> 
              </span>
              <input
                type="tel"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                id="phone"
                name="phone"
                value={basicInfo.phone}
                onChange={handleBasicInfoChange}
                placeholder="Enter Phone Number"
                required
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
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
                value={basicInfo.date_of_birth}
                onChange={handleBasicInfoChange}
                required
              />
              {errors.date_of_birth && <div className="invalid-feedback">{errors.date_of_birth}</div>}
            </div>
          </div>
        </div>

        {/* Age */}
        <div className="col-xxl-3 col-lg-4 col-sm-6">
          <div className="mb-3">
            <label className="form-label" htmlFor="age">Age</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-calendar-2-line"></i>
              </span>
              <input
                type="number"
                min="0"
                className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                id="age"
                name="age"
                value={basicInfo.age}
                onChange={handleBasicInfoChange}
                placeholder="Enter Age"
                required
                disabled
              />
              {errors.age && <div className="invalid-feedback">{errors.age}</div>}
            </div>
          </div>
        </div>

        {/* Maturity */}
        <div className="col-xxl-3 col-lg-4 col-sm-6">
          <div className="mb-3">
            <label className="form-label" htmlFor="maturity">Maturity</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-user-2-line"></i>
              </span>
              <select
                className={`form-control ${errors.maturity ? 'is-invalid' : ''}`}
                id="maturity"
                name="maturity"
                value={basicInfo.maturity}
                onChange={handleBasicInfoChange}
                required
                disabled
              >
                <option value="">Select Maturity</option>
                {maturityChoices.map(choice => (
                  <option key={choice.value} value={choice.value}>{choice.label}</option>
                ))}
              </select>
              {errors.maturity && <div className="invalid-feedback">{errors.maturity}</div>}
            </div>
          </div>
        </div>

        {/* Occupation */}
        {!isEmergency && (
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
                  value={basicInfo.occupation}
                  onChange={handleBasicInfoChange}
                  placeholder="Enter Occupation"
                />
                {errors.occupation && <div className="invalid-feedback">{errors.occupation}</div>}
              </div>
            </div>
          </div>
        )}

        {/* Gender */}
        {!isEmergency && (
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <div className="m-0">
                {genders.map(gender => (
                  <div className="form-check form-check-inline" key={gender.id}>
                    <input 
                      className="form-check-input" 
                      type="radio" 
                      name="gender"
                      id={`gender${gender.id}`} 
                      value={gender.id}
                      checked={basicInfo.gender == gender.id}
                      onChange={handleBasicInfoChange}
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
        )}

        {/* Marital Status */}
        {!isEmergency && (
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="marital_status">Marital Status</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-vip-crown-2-line"></i>
                </span>
                <select 
                  className={`form-select ${errors.marital_status ? 'is-invalid' : ''}`}
                  id="marital_status"
                  name="marital_status"
                  value={basicInfo.marital_status}
                  onChange={handleBasicInfoChange}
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
        )}

        {/* Religion */}
        {!isEmergency && (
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
                  value={basicInfo.religion}
                  onChange={handleBasicInfoChange}
                >
                  <option value="">Select Religion</option>
                  {religions.map(r => (
                    <option key={r.id} value={r.id}>{r.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderContactDetails = () => (
    <div>
      
      {/* Residential Address Section */}
      <div className="mb-5">
        <h5 className="mb-3 text-primary">Residential Address</h5>
        <div className="row gx-4">
          {/* Country */}
          {/* <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="residential_country">Country <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-global-line"></i>
                </span>
                <select
                  className={`form-select ${errors.residential_country ? 'is-invalid' : ''}`}
                  id="residential_country"
                  name="residential_country"
                  value={contactDetails.residential_country}
                  onChange={handleContactDetailsChange}
                  required
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country.value} value={country.value}>{country.label}</option>
                  ))}
                </select>
                {errors.residential_country && <div className="invalid-feedback">{errors.residential_country}</div>}
              </div>
            </div>
          </div> */}

          

          {/* State of Origin */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="state_of_origin">State of Origin <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-map-pin-line"></i>
                </span>
                <select
                  className={`form-select ${errors.state_of_origin ? 'is-invalid' : ''}`}
                  id="state_of_origin"
                  name="state_of_origin"
                  value={contactDetails.state_of_origin}
                  onChange={handleContactDetailsChange}
                  required
                >
                  <option value="">Select State</option>
                  {states.map(state => (
                    <option key={state.id} value={state.id}>{state.title}</option>
                  ))}
                </select>
                {errors.state_of_origin && <div className="invalid-feedback">{errors.state_of_origin}</div>}
              </div>
            </div>
          </div>

          {/* LGA */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="residential_lga">Local Government Area</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-community-line"></i>
                </span>
                <select
                  className="form-select"
                  id="residential_lga"
                  name="residential_lga"
                  value={contactDetails.residential_lga}
                  onChange={handleContactDetailsChange}
                >
                  <option value="">Select LGA</option>
                  {residentialLgas.map(lga => (
                    <option key={lga.id} value={lga.id}>{lga.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Town */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="residential_town">Town</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-building-line"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="residential_town"
                  name="residential_town"
                  value={contactDetails.residential_town}
                  onChange={handleContactDetailsChange}
                  placeholder="Enter town"
                />
              </div>
            </div>
          </div>

          {/* National ID */}
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="national_id">National ID <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-fingerprint-line"></i>
                </span>
                <input
                  type="number"
                  className={`form-control ${errors.national_id ? 'is-invalid' : ''}`}
                  id="national_id"
                  name="national_id"
                  value={contactDetails.national_id}
                  onChange={handleContactDetailsChange}
                  placeholder="Enter National ID"
                  required
                />
                {errors.national_id && <div className="invalid-feedback">{errors.national_id}</div>}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="col-xxl-6 col-lg-8 col-sm-12">
            <div className="mb-3">
              <label className="form-label" htmlFor="residential_address">Address <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-home-line"></i>
                </span>
                <input
                  type="text"
                  className={`form-control ${errors.residential_address ? 'is-invalid' : ''}`}
                  id="residential_address"
                  name="residential_address"
                  value={contactDetails.residential_address}
                  onChange={handleContactDetailsChange}
                  placeholder="Enter residential address"
                  required
                />
                {errors.residential_address && <div className="invalid-feedback">{errors.residential_address}</div>}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Permanent Address Section */}
      {/* <div className="mb-5">
        <h5 className="mb-3 text-primary">Permanent Address</h5>
        <div className="row gx-4">
          
          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="state_of_residence">State of Residence <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-map-pin-2-line"></i>
                </span>
                <select
                  className={`form-select ${errors.state_of_residence ? 'is-invalid' : ''}`}
                  id="state_of_residence"
                  name="state_of_residence"
                  value={contactDetails.state_of_residence}
                  onChange={handleContactDetailsChange}
                  required
                >
                  <option value="">Select State</option>
                  {states.map(state => (
                    <option key={state.id} value={state.id}>{state.title}</option>
                  ))}
                </select>
                {errors.state_of_residence && <div className="invalid-feedback">{errors.state_of_residence}</div>}
              </div>
            </div>
          </div>

          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="permanent_lga">Local Government Area</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-community-line"></i>
                </span>
                <select
                  className="form-select"
                  id="permanent_lga"
                  name="permanent_lga"
                  value={contactDetails.permanent_lga}
                  onChange={handleContactDetailsChange}
                >
                  <option value="">Select LGA</option>
                  {permanentLgas.map(lga => (
                    <option key={lga.id} value={lga.id}>{lga.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="col-xxl-3 col-lg-4 col-sm-6">
            <div className="mb-3">
              <label className="form-label" htmlFor="permanent_town">Town</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-building-2-line"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  id="permanent_town"
                  name="permanent_town"
                  value={contactDetails.permanent_town}
                  onChange={handleContactDetailsChange}
                  placeholder="Enter town"
                />
              </div>
            </div>
          </div>

          <div className="col-xxl-6 col-lg-8 col-sm-12">
            <div className="mb-3">
              <label className="form-label" htmlFor="permanent_address">Address <span className="text-danger">*</span></label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="ri-home-2-line"></i>
                </span>
                <input
                  type="text"
                  className={`form-control ${errors.permanent_address ? 'is-invalid' : ''}`}
                  id="permanent_address"
                  name="permanent_address"
                  value={contactDetails.permanent_address}
                  onChange={handleContactDetailsChange}
                  placeholder="Enter permanent address"
                  required
                />
                {errors.permanent_address && <div className="invalid-feedback">{errors.permanent_address}</div>}
              </div>
            </div>
          </div>

        </div>
      </div> */}
    </div>
  );

  const renderNextOfKin = () => (
    <div>
      
      <div className="row gx-4">
        {/* Full Names */}
        <div className="col-xxl-4 col-lg-4 col-sm-12">
          <div className="mb-3">
            <label className="form-label" htmlFor="full_names">Full Names <span className="text-danger">*</span></label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-user-line"></i>
              </span>
              <input
                type="text"
                className={`form-control ${errors.full_names ? 'is-invalid' : ''}`}
                id="full_names"
                name="full_names"
                value={nextOfKin.full_names}
                onChange={handleNextOfKinChange}
                placeholder="Enter full names"
                required
              />
              {errors.full_names && <div className="invalid-feedback">{errors.full_names}</div>}
            </div>
          </div>
        </div>

        {/* Phone Number */}
        <div className="col-xxl-4 col-lg-4 col-sm-12">
          <div className="mb-3">
            <label className="form-label" htmlFor="phone_no">Phone Number <span className="text-danger">*</span></label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-phone-line"></i>
              </span>
              <input
                type="tel"
                className={`form-control ${errors.phone_no ? 'is-invalid' : ''}`}
                id="phone_no"
                name="phone_no"
                value={nextOfKin.phone_no}
                onChange={handleNextOfKinChange}
                placeholder="Enter phone number"
                required
              />
              {errors.phone_no && <div className="invalid-feedback">{errors.phone_no}</div>}
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="col-xxl-4 col-lg-4 col-sm-12">
          <div className="mb-3">
            <label className="form-label" htmlFor="kin_email">Email <span className="text-danger">*</span></label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-mail-line"></i>
              </span>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                id="kin_email"
                name="email"
                value={nextOfKin.email}
                onChange={handleNextOfKinChange}
                placeholder="Enter email"
                required
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="col-12">
          <div className="mb-3">
            <label className="form-label" htmlFor="kin_address">Address <span className="text-danger">*</span></label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-home-3-line"></i>
              </span>
              <textarea
                className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                id="kin_address"
                name="address"
                value={nextOfKin.address}
                onChange={handleNextOfKinChange}
                placeholder="Enter address"
                rows="3"
                required
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPhotoUpload = () => (
    <div>
      
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label" htmlFor="photo">Patient Photo (Optional)</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="ri-image-line"></i>
              </span>
              <input
                type="file"
                className="form-control"
                id="photo"
                name="photo"
                onChange={handlePhotoChange}
                accept="image/*"
              />
            </div>
            <small className="form-text text-muted">
              Accepted formats: JPG, PNG, GIF. Max size: 5MB
            </small>
          </div>
          
          {photoPreview && (
            <div className="text-center mt-3">
              <img
                src={photoPreview}
                alt="Preview"
                className="img-thumbnail"
                style={{ maxWidth: '200px', maxHeight: '200px' }}
              />
              <div className="mt-2">
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    setPhoto(null);
                    setPhotoPreview(null);
                    document.getElementById('photo').value = '';
                  }}
                >
                  Remove Photo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderBasicInfo();
      case 2:
        return renderContactDetails();
      case 3:
        return renderNextOfKin();
      case 4:
        return renderPhotoUpload();
      default:
        return renderBasicInfo();
    }
  };

  return (
  <div className="container-fluid">
    <div className="card">
      <div className="card-header">
      </div>
      <div className="card-body">
        {/* Only show step indicator in normal mode */}
        {!isEmergency && renderStepIndicator()}

        {/* Submit Message Alert */}
        {submitMessage && (
          <div className={`alert ${submitMessageType === 'success' ? 'alert-success' : 'alert-danger'} mb-3`}>
            {submitMessage}
          </div>
        )}

        {renderCurrentStep()}

        {/* Navigation Buttons */}
        <div className="d-flex justify-content-between mt-4">
          {isEmergency ? (
            // Emergency mode - only show Submit button centered
            <div className="w-100 text-center">
              <button
                type="button"
                className="btn btn-success btn-lg"
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{ minWidth: '200px' }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit
                  </>
                )}
              </button>
            </div>
          ) : (
            // Normal mode - show Previous/Next buttons
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevious}
                disabled={currentStep === 1}
              >
                <i className="ri-arrow-left-line me-1"></i>
                Previous
              </button>

              <div className="text-center">
                <span className="text-muted">
                  Step {currentStep} of {totalSteps}
                </span>
              </div>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  Next
                  <i className="ri-arrow-right-line ms-1"></i>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  style={{ minWidth: '150px' }}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="ri-check-line me-1"></i>
                      Submit
                    </>
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  </div>
);
};

export default PatientRegistration;




