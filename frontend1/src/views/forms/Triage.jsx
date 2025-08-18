import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import axios from 'axios';
import {
  Box,
  Button,
  Grid,
  Typography,
  Card,
  CardContent,
  Link,
  Alert
} from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

const Triage = () => {
  const [formData, setFormData] = useState({
    pid: '',
    temp: '',
    weight: '',
    height: '',
    bp: '',
    spo2: '',
    pulse: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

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
      const formDataToSend = new FormData();

      Object.keys(formData).forEach(key => {
        if (formData[key] !== '' && formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await axios.post(
        'http://127.0.0.1:8000/triageapi/triages/',
        formDataToSend,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Triage record creation successful:', response.data);
      setSubmitMessage('Triage record created successfully!');

      // Reset form
      setFormData({
        pid: '',
        temp: '',
        weight: '',
        height: '',
        bp: '',
        spo2: '',
        pulse: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Triage record creation failed:', error);
      if (error.response) {
        if (error.response.status === 400) {
          const serverErrors = error.response.data;
          setErrors(serverErrors);
          setSubmitMessage('Please fix the errors below');
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
        } else {
          setSubmitMessage('Triage record creation failed. Please try again.');
        }
      } else {
        setSubmitMessage('Network error. Please check your connection and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 3, backgroundColor: 'grey.50', minHeight: '100vh' }}>
      <Card sx={{ mt: 2, boxShadow: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Link component={RouterLink} to="/forms/encounter">Go to Encounter</Link> <br />
          <Link component={RouterLink} to="/forms/registration">Go to User Registration</Link><br />
          <Link component={RouterLink} to="/forms/random-form">Register Patient</Link><br />
          <Link component={RouterLink} to="/forms/radiology-request">Create Radiology Request</Link>
          
          <Typography variant="h4" component="h2" sx={{ mt: 2, mb: 3 }}>
            Create New Triage Record
          </Typography>

          {submitMessage && (
            <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
              {submitMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} width="100%">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="pid">Patient ID</CustomFormLabel>
                <CustomTextField
                  id="pid"
                  name="pid"
                  type="number"
                  value={formData.pid}
                  onChange={handleChange}
                  placeholder="Enter patient ID"
                  variant="outlined"
                  fullWidth
                  required
                  error={!!errors.pid}
                  helperText={errors.pid}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="temp">Temperature (°C)</CustomFormLabel>
                <CustomTextField
                  id="temp"
                  name="temp"
                  type="number"
                  value={formData.temp}
                  onChange={handleChange}
                  placeholder="Enter temperature in Celsius"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "0.1",
                    min: "30",
                    max: "45"
                  }}
                  error={!!errors.temp}
                  helperText={errors.temp}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="weight">Weight (kg)</CustomFormLabel>
                <CustomTextField
                  id="weight"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Enter weight in kg"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "0.1",
                    min: "0"
                  }}
                  error={!!errors.weight}
                  helperText={errors.weight}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="height">Height (cm)</CustomFormLabel>
                <CustomTextField
                  id="height"
                  name="height"
                  type="number"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="Enter height in cm"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "0.1",
                    min: "0",
                    max: "300"
                  }}
                  error={!!errors.height}
                  helperText={errors.height}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="bp">Blood Pressure</CustomFormLabel>
                <CustomTextField
                  id="bp"
                  name="bp"
                  value={formData.bp}
                  onChange={handleChange}
                  placeholder="e.g. 120/80"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    maxLength: 7
                  }}
                  error={!!errors.bp}
                  helperText={errors.bp || "Format: systolic/diastolic (e.g., 120/80)"}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="spo2">SpO2 (%)</CustomFormLabel>
                <CustomTextField
                  id="spo2"
                  name="spo2"
                  type="number"
                  value={formData.spo2}
                  onChange={handleChange}
                  placeholder="Enter oxygen saturation percentage"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "0.1",
                    min: "0",
                    max: "100"
                  }}
                  error={!!errors.spo2}
                  helperText={errors.spo2}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3, lg: 3 }}>
                <CustomFormLabel htmlFor="pulse">Pulse (bpm)</CustomFormLabel>
                <CustomTextField
                  id="pulse"
                  name="pulse"
                  type="number"
                  value={formData.pulse}
                  onChange={handleChange}
                  placeholder="Enter pulse rate"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "1",
                    min: "0",
                    max: "300"
                  }}
                  error={!!errors.pulse}
                  helperText={errors.pulse}
                />
              </Grid>
            </Grid>

            <Box display="flex" justifyContent="center" mt={4}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={isSubmitting}
                sx={{ minWidth: 220 }}
              >
                {isSubmitting ? 'Creating Record...' : 'Create Triage Record'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Triage;