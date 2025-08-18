import { useState, useEffect } from 'react';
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
  Alert,
  MenuItem
} from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

const RadiologyRequest = () => {
  const [formData, setFormData] = useState({
    test: '', // Changed from test_id
    patient: '', // Added patient field
    clinical_notes: '',
    requested_by: '',
    status: 'pending'
  });

  const [radiologyTests, setRadiologyTests] = useState([]);
  const [users, setUsers] = useState([]); // Users will be used for both patient and requested_by
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const statusChoices = [
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  useEffect(() => {
    // Fetch radiology tests
    axios.get('http://127.0.0.1:8000/radiologyapi/rtest/')
      .then(res => setRadiologyTests(res.data))
      .catch(err => console.error('Error fetching radiology tests:', err));

    // Fetch users (for both patient and requested_by fields)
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
      
      // Send as JSON instead of FormData
      const dataToSend = {
        test: formData.test,
        patient: formData.patient,
        clinical_notes: formData.clinical_notes,
        requested_by: formData.requested_by,
        status: formData.status
      };

      const response = await axios.post(
        'http://127.0.0.1:8000/radiologyapi/request/',
        dataToSend, // Send as JSON object
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Radiology request creation successful:', response.data);
      setSubmitMessage('Radiology request created successfully!');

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
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
        } else {
          setSubmitMessage('Radiology request creation failed. Please try again.');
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
          <Link component={RouterLink} to="/forms/radiology">Create Radiology Test</Link><br />
          <Link component={RouterLink} to="/forms/triage">Go to Triage</Link>         
          
          
          <Typography variant="h4" component="h2" sx={{ mt: 2, mb: 3 }}>
            Create New Radiology Request
          </Typography>

          {submitMessage && (
            <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
              {submitMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} width="100%">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="patient">Patient</CustomFormLabel>
                <CustomSelect
                  labelId="patient-label"
                  id="patient"
                  name="patient"
                  value={formData.patient || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.patient}
                >
                  {users.map(user => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.user?.first_name && user.user?.last_name
                        ? `${user.user.first_name} ${user.user.last_name}`
                        : user.user?.username || user.username || `User ID: ${user.id}`}
                    </MenuItem>
                  ))}
                </CustomSelect>
                {errors.patient && <Typography color="error" variant="caption">{errors.patient}</Typography>}
              </Grid>

              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="test">Radiology Test</CustomFormLabel>
                <CustomSelect
                  labelId="test-label"
                  id="test"
                  name="test"
                  value={formData.test || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.test}
                >
                  {radiologyTests.map(test => (
                    <MenuItem key={test.id} value={test.id}>
                      {test.title} - #{test.cost}
                    </MenuItem>
                  ))}
                </CustomSelect>
                {errors.test && <Typography color="error" variant="caption">{errors.test}</Typography>}
              </Grid>

              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="requested_by">Requested By</CustomFormLabel>
                <CustomSelect
                  labelId="requested-by-label"
                  id="requested_by"
                  name="requested_by"
                  value={formData.requested_by || ''}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.requested_by}
                >
                  {users.map(user => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.user?.first_name && user.user?.last_name
                        ? `${user.user.first_name} ${user.user.last_name}`
                        : user.user?.username || user.username || `User ID: ${user.id}`}
                    </MenuItem>
                  ))}
                </CustomSelect>
                {errors.requested_by && <Typography color="error" variant="caption">{errors.requested_by}</Typography>}
              </Grid>

              <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                <CustomFormLabel htmlFor="status">Status</CustomFormLabel>
                <CustomSelect
                  labelId="status-label"
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  fullWidth
                  required
                  error={!!errors.status}
                >
                  {statusChoices.map(choice => (
                    <MenuItem key={choice.value} value={choice.value}>
                      {choice.label}
                    </MenuItem>
                  ))}
                </CustomSelect>
                {errors.status && <Typography color="error" variant="caption">{errors.status}</Typography>}
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomFormLabel htmlFor="clinical_notes">Clinical Notes</CustomFormLabel>
                <CustomTextField
                  id="clinical_notes"
                  name="clinical_notes"
                  value={formData.clinical_notes}
                  onChange={handleChange}
                  placeholder="Enter clinical notes (optional)"
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={4}
                  error={!!errors.clinical_notes}
                  helperText={errors.clinical_notes}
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
                {isSubmitting ? 'Creating Request...' : 'Create Radiology Request'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RadiologyRequest;