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
  MenuItem
} from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';


const RandomForm = () => {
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
    religion: ''
  });

  const [genders, setGenders] = useState([]);
  const [maritalStatuses, setMaritalStatuses] = useState([]);
  const [religions, setReligions] = useState([]);
  const [dob, setDob] = useState(null)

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

  }, []);

  const handleChange = (e) => {
     if (e && e.target) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting formData:', formData);
    alert('Form submitted successfully!');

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
        religion: ''
    });

    setDob(null)
  
    try {
      const token = localStorage.getItem('token');

        const payload = {
            user: {
                first_name: formData.first_name,
                last_name: formData.last_name,
                other_name: formData.other_name,
                username: formData.username,
                email: formData.email,
                gender: formData.gender,
            },
            marital_status: formData.marital_status,
            religion: formData.religion,
            date_of_birth: formData.date_of_birth,
            occupation: formData.occupation,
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
    } catch (error) {
      console.error('Registration failed:', {
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  };

return (
    <Box sx={{ p: 3, backgroundColor: 'grey.50', minHeight: '100vh' }}>
      
      <Card sx={{ mt: 2, boxShadow: 3 }}>
        <CardContent sx={{ p: 3 }}>
          {/* <Link component={RouterLink} to="/forms/random-form">Register Patient</Link>           */}
            <h2>Patient Registration</h2>
          <Box width="100%">
                          <Grid container spacing={2} size={{
              xs: 12,
              sm: 12,
              lg: 12,
            }}>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="firstName">First Name</CustomFormLabel>
                <CustomTextField id="firstName" name="first_name" onChange={handleChange} placeholder="Enter your first name" variant="outlined" fullWidth required/>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="lastName">Last Name</CustomFormLabel>
                <CustomTextField id="lastName" name="last_name" onChange={handleChange} placeholder="Enter your last name" variant="outlined" fullWidth required/>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="otherName">Other Name</CustomFormLabel>
                <CustomTextField id="otherName" name="other_name" onChange={handleChange} placeholder="Enter your other name" variant="outlined" fullWidth required/>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="username">Username</CustomFormLabel>
                <CustomTextField id="username" name="username" onChange={handleChange} placeholder="Enter your username" variant="outlined" fullWidth required/>
              </Grid> 
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="email">Email</CustomFormLabel>
                <CustomTextField id="email" name="email" onChange={handleChange} placeholder="Enter your email" variant="outlined" fullWidth required/>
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
                    }}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        required: true,
                        name: 'date_of_birth',
                        sx: {
                          '& .MuiSvgIcon-root': {
                            width: '18px',
                            height: '18px',
                          },
                          '& .MuiFormHelperText-root': {
                            display: 'none',
                          },
                        },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>   
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="occupation">Occupation</CustomFormLabel>
                <CustomTextField id="occupation" name="occupation" onChange={handleChange} placeholder="Enter your occupation" variant="outlined" fullWidth required/>
              </Grid> 
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="demo-simple-select">Gender</CustomFormLabel>
                <CustomSelect
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  name="gender"
                  value={formData.gender || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                {genders.map(g => (
                  <MenuItem key={g.id} value={g.id}>{g.title}</MenuItem>
                ))}
                </CustomSelect>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="demo-simple-select">Marital Status</CustomFormLabel>
                <CustomSelect
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  name="marital_status"
                  value={formData.marital_status || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  {maritalStatuses.map(ms => (
                    <MenuItem key={ms.id} value={ms.id}>{ms.title}</MenuItem>
                  ))}
                </CustomSelect>
              </Grid>
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="demo-simple-select">Religion</CustomFormLabel>
                <CustomSelect
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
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
              {/* <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="password">Password</CustomFormLabel>
                <CustomTextField id="password" name="password" onChange={handleChange} placeholder="Enter your password" variant="outlined" fullWidth required/>
              </Grid> 
              <Grid size={{ xs: 12, sm: 4, lg: 4 }}>
                <CustomFormLabel htmlFor="confirmPassword">Confirm Password</CustomFormLabel>
                <CustomTextField id="confirmPassword" name="confirm_password" onChange={handleChange} placeholder="Confirm your password" variant="outlined" fullWidth required/>
              </Grid>          */}
            </Grid>
            
              <Box display="flex" justifyContent="center" mt={3}>
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  color="success"
                  size="large"
                  sx={{ minWidth: 220 }}
                >
                  Submit
                </Button>
              </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RandomForm;
