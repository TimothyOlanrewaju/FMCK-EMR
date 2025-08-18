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

const RadiologyTest = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    cost: ''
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
        'http://127.0.0.1:8000/radiologyapi/rtest/',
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
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
        } else {
          setSubmitMessage('Radiology test creation failed. Please try again.');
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
          <Link component={RouterLink} to="/forms/radiology-request">Create Radiology Request</Link><br />
          <Link component={RouterLink} to="/forms/triage">Go to Triage</Link>         
          
          
          <Typography variant="h4" component="h2" sx={{ mt: 2, mb: 3 }}>
            Create New Radiology Test
          </Typography>

          {submitMessage && (
            <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
              {submitMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} width="100%">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="title">Title</CustomFormLabel>
                <CustomTextField
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter test title"
                  variant="outlined"
                  fullWidth
                  required
                  error={!!errors.title}
                  helperText={errors.title}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="cost">Cost</CustomFormLabel>
                <CustomTextField
                  id="cost"
                  name="cost"
                  type="number"
                  value={formData.cost}
                  onChange={handleChange}
                  placeholder="Enter cost"
                  variant="outlined"
                  fullWidth
                  required
                  inputProps={{
                    step: "0.01",
                    min: "0"
                  }}
                  error={!!errors.cost}
                  helperText={errors.cost}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomFormLabel htmlFor="description">Description</CustomFormLabel>
                <CustomTextField
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter test description (optional)"
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={4}
                  error={!!errors.description}
                  helperText={errors.description}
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
                {isSubmitting ? 'Creating Test...' : 'Create Radiology Test'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>

    
  );
};

export default RadiologyTest;