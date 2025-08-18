import React, {useEffect, useState} from 'react';
import { Link as RouterLink } from 'react-router';
import axios from 'axios';
import {
  Box,
  Button,
  Stepper,
  Step,
  StepLabel,
  Grid,
  FormControlLabel,
  Checkbox,
  Typography,
  Card,
  CardContent,
  Breadcrumbs,
  Link,
  TextField,
  FormLabel,
  MenuItem,
  Alert
} from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

const RegistrationForm = () => {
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
  const [dob, setDob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/accountapi/gender/')
      .then(res => setGenders(res.data))
      .catch(err => console.error('Error fetching genders:', err));

    axios.get('http://127.0.0.1:8000/accountapi/marital_status')
      .then(res => setMaritalStatuses(res.data))
      .catch(err => console.error('Error fetching marital statuses:', err));

    axios.get('http://127.0.0.1:8000/accountapi/religion/')
      .then(res => setReligions(res.data))
      .catch(err => console.error('Error fetching religions:', err));

    axios.get('http://127.0.0.1:8000/accountapi/usergroup/')
      .then(res => setUserCategories(res.data))
      .catch(err => console.error('Error fetching user categories:', err));
  }, []);

  const validateForm = () => {
    const newErrors = {};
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
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const token = localStorage.getItem('token');

      const payload = {
        user:{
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
        'http://127.0.0.1:8000/accountapi/user/',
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
      setDob(null);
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
      } else if (error.response?.status === 401) {
        setSubmitMessage('Authentication failed. Please login again.');
      } else {
        setSubmitMessage('Registration failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 3, backgroundColor: 'grey.50', minHeight: '100vh' }}>
      <Card sx={{ mt: 2, boxShadow: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Link component={RouterLink} to="/forms/random-form">Register Patient</Link> <br />          
          <Link component={RouterLink} to="/forms/encounter">Go to Encounter</Link><br />         
          <Link component={RouterLink} to="/forms/radiology">Go to Radiology</Link><br />       
          <Link component={RouterLink} to="/forms/triage">Go to Triage</Link>         
          <h2>Staff Registration</h2>
          
          {submitMessage && (
            <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
              {submitMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} width="100%">
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="firstName">First Name</CustomFormLabel>
                <CustomTextField 
                  id="firstName" 
                  name="first_name" 
                  value={formData.first_name}
                  onChange={handleChange} 
                  placeholder="Enter your first name" 
                  variant="outlined" 
                  fullWidth 
                  required
                  error={!!errors.first_name}
                  helperText={errors.first_name}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="lastName">Last Name</CustomFormLabel>
                <CustomTextField 
                  id="lastName" 
                  name="last_name" 
                  value={formData.last_name}
                  onChange={handleChange} 
                  placeholder="Enter your last name" 
                  variant="outlined" 
                  fullWidth 
                  required
                  error={!!errors.last_name}
                  helperText={errors.last_name}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="otherName">Other Name</CustomFormLabel>
                <CustomTextField 
                  id="otherName" 
                  name="other_name" 
                  value={formData.other_name}
                  onChange={handleChange} 
                  placeholder="Enter your other name" 
                  variant="outlined" 
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="username">Username</CustomFormLabel>
                <CustomTextField 
                  id="username" 
                  name="username" 
                  value={formData.username}
                  onChange={handleChange} 
                  placeholder="Enter your username" 
                  variant="outlined" 
                  fullWidth 
                  required
                  error={!!errors.username}
                  helperText={errors.username}
                />
              </Grid> 
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="email">Email</CustomFormLabel>
                <CustomTextField 
                  id="email" 
                  name="email" 
                  type="email"
                  value={formData.email}
                  onChange={handleChange} 
                  placeholder="Enter your email" 
                  variant="outlined" 
                  fullWidth 
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>      
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="dateOfBirth">Date of Birth</CustomFormLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="Date of Birth"
                    value={dob}
                    onChange={(newValue) => {
                      setDob(newValue);
                      setFormData((prev) => ({
                        ...prev,
                        date_of_birth: newValue ? newValue.format('YYYY-MM-DD') : '',
                      }));
                      if (errors.date_of_birth) {
                        setErrors(prev => ({ ...prev, date_of_birth: '' }));
                      }
                    }}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        required: true,
                        name: 'date_of_birth',
                        error: !!errors.date_of_birth,
                        helperText: errors.date_of_birth,
                        sx: {
                          '& .MuiSvgIcon-root': {
                            width: '18px',
                            height: '18px',
                          },
                        },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>   
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="occupation">Occupation</CustomFormLabel>
                <CustomTextField 
                  id="occupation" 
                  name="occupation" 
                  value={formData.occupation}
                  onChange={handleChange} 
                  placeholder="Enter your occupation" 
                  variant="outlined" 
                  fullWidth
                  error={!!errors.occupation}
                  helperText={errors.occupation}
                />
              </Grid> 
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="gender">Gender</CustomFormLabel>
                <CustomSelect
                  labelId="gender-label"
                  id="gender"
                  name="gender"
                  value={formData.gender || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.gender}
                >
                  {genders.map(g => (
                    <MenuItem key={g.id} value={g.id}>{g.title}</MenuItem>
                  ))}
                </CustomSelect>
                {errors.gender && <Typography color="error" variant="caption">{errors.gender}</Typography>}
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="marital_status">Marital Status</CustomFormLabel>
                <CustomSelect
                  labelId="marital-status-label"
                  id="marital_status"
                  name="marital_status"
                  value={formData.marital_status || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.marital_status}
                >
                  {maritalStatuses.map(ms => (
                    <MenuItem key={ms.id} value={ms.id}>{ms.title}</MenuItem>
                  ))}
                </CustomSelect>
                {errors.marital_status && <Typography color="error" variant="caption">{errors.marital_status}</Typography>}
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="religion">Religion</CustomFormLabel>
                <CustomSelect
                  labelId="religion-label"
                  id="religion"
                  name="religion"
                  value={formData.religion || ''}
                  onChange={handleChange}
                  fullWidth
                >
                  {religions.map(r => (
                    <MenuItem key={r.id} value={r.id}>{r.title}</MenuItem>
                  ))}
                </CustomSelect>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="user_category">Category</CustomFormLabel>
                <CustomSelect
                  labelId="user-category-label"
                  id="user_category"
                  name="user_category"
                  value={formData.user_category || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.user_category}
                >
                  {userCategories.map(uc => (
                    <MenuItem key={uc.id} value={uc.id}>{uc.title}</MenuItem>
                  ))}
                </CustomSelect>
                {errors.user_category && <Typography color="error" variant="caption">{errors.user_category}</Typography>}
              </Grid>    
            </Grid>
            
            <Box display="flex" justifyContent="center" mt={3}>
              <Button
                type="submit"
                variant="contained"
                color="success"
                size="large"
                disabled={isSubmitting}
                sx={{ minWidth: 220 }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegistrationForm;