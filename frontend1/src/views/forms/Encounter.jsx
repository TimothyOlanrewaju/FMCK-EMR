// // NOTES
// // NO CLINIC ENDPOINT TO FETCH DYNAMICALLY?
// // IS A PREVIEW OF THE ENCOUNTER NECESSARY?
// // VISIT ID-AUTOMATIC AND READ-ONLY?

// import { useState, useEffect } from 'react';
// import { Link as RouterLink } from 'react-router';
// import axios from 'axios';
// import {
//   Box,
//   Button,
//   Grid,
//   FormControlLabel,
//   Checkbox,
//   Typography,
//   Card,
//   CardContent,
//   Link,
//   MenuItem,
//   Alert,
//   Tabs,
//   Tab
// } from '@mui/material';
// import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
// import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
// import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

// const Encounter = () => {
  
//   const [formData, setFormData] = useState({
//     visit_id: '',
//     visit_status: true,
//     is_inpatient: false,
//     send_by: '',
//     send_to: '',
//     patient: ''
//   });

//   const [users, setUsers] = useState([]);
//   const [clinics, setClinics] = useState([
//     {id:1, title:'A&E'},
//     {id:2, title:'GOPD'}
//   ]);
//   const [patients, setPatients] = useState([]);
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitMessage, setSubmitMessage] = useState('');
//   const [tabIndex, setTabIndex] = useState(0);

//   useEffect(() => {
//     axios.get('http://127.0.0.1:8000/accountapi/user/')
//       .then(res => {
//       setUsers(res.data);
//       setPatients(res.data);
//     })

//     // axios.get('http://127.0.0.1:8000/clinics') // NO CLINIC ENDPOINT??
//     //   .then(res => setClinics(res.data))
//     //   .catch(err => console.error('Error fetching clinics:', err));

//     // axios.get('http://127.0.0.1:8000/accountapi/user/')
//     //   .then(res => setPatients(res.data))
//     //   .catch(err => console.error('Error fetching patient:', err));
//   }, []);

//   const handleChange = (e) => {
//     if (e && e.target) {
//       const { name, value, type, checked } = e.target;
//       setFormData(prev => ({
//         ...prev,
//         [name]: type === 'checkbox' ? checked : value
//       }));

//       if (errors[name]) {
//         setErrors(prev => ({
//           ...prev,
//           [name]: ''
//         }));
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setSubmitMessage('');

//     try {
//       const token = localStorage.getItem('token');
//       const formDataToSend = new FormData();

//       Object.keys(formData).forEach(key => {
//         if (formData[key] !== '' && formData[key] !== null) {
//           formDataToSend.append(key, formData[key]);
//         }
//       });

//       const response = await axios.post(
//         'http://127.0.0.1:8000/encounterapi/encounters/',
//         formDataToSend,
//         {
//           headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Token ${token}`,
//           }
//         }
//       );

//       console.log('Encounter creation successful:', response.data);
//       setSubmitMessage('Encounter created successfully!');

//       setFormData({
//         visit_id: '',
//         visit_status: true,
//         is_inpatient: false,
//         send_by: '',
//         send_to: '',
//         patient: ''
//       });
//       setErrors({});
//     } catch (error) {
//     console.error('Encounter creation failed:', error);
//     if (error.response) {
//       if (error.response.status === 400) {
//         const serverErrors = error.response.data;
//         setErrors(serverErrors);
//         setSubmitMessage('Please fix the errors below');
//       } else if (error.response.status === 401) {
//         setSubmitMessage('Authentication failed. Please login again.');
//       } else {
//         setSubmitMessage('Encounter creation failed. Please try again.');
//       }
//     } else {
//       setSubmitMessage('Network error. Please check your connection and try again.');
//     }
//   }
    
//   };

//   return (
//     <Box sx={{ p: 3, backgroundColor: 'grey.50', minHeight: '100vh' }}>
//       <Card sx={{ mt: 2, boxShadow: 3 }}>
//         <CardContent sx={{ p: 3 }}>
//           <Tabs
//             value={tabIndex}
//             onChange={(e, newValue) => setTabIndex(newValue)}
//             centered
//             textColor="primary"
//             indicatorColor="primary"
//             sx={{ mb: 3 }}
//           >
//             <Tab label="Create Encounter" />
//             <Tab label="Create Transfer" />
//           </Tabs>

//           {tabIndex === 0 && (
//             <>
//               <Link component={RouterLink} to="/forms/random-form">Register Patient</Link> <br />
//               <Link component={RouterLink} to="/forms/registration">Go to User Registration</Link><br />
//               <Link component={RouterLink} to="/forms/radiology">Go to Radiology</Link>
//               <h2>Create New Encounter</h2>

//               {submitMessage && (
//                 <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
//                   {submitMessage}
//                 </Alert>
//               )}

//               <Box component="form" onSubmit={handleSubmit} width="100%">
//                 <Grid container spacing={2} sx={{ mt: 3 }}>
//                   <Grid>
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.visit_status}
//                           onChange={handleChange}
//                           name="visit_status"
//                         />
//                       }
//                       label="Visit Status"
//                     />
//                   </Grid>
//                   <Grid>
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           checked={formData.is_inpatient}
//                           onChange={handleChange}
//                           name="is_inpatient"
//                         />
//                       }
//                       label="Is Inpatient"
//                     />
//                   </Grid>
//                 </Grid>

//                 <Grid container spacing={2}>
//                   <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
//                     <CustomFormLabel htmlFor="visit_id">Visit ID</CustomFormLabel>
//                     <CustomTextField
//                       id="visit_id"
//                       name="visit_id"
//                       type="number"
//                       value={formData.visit_id}
//                       onChange={handleChange}
//                       placeholder="Enter visit ID"
//                       variant="outlined"
//                       fullWidth
//                       required
//                       error={!!errors.visit_id}
//                       helperText={errors.visit_id}
//                     />
//                   </Grid>

//                   <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
//                     <CustomFormLabel htmlFor="send_by">Send By</CustomFormLabel>
//                     <CustomSelect
//                       labelId="send-by-label"
//                       id="send_by"
//                       name="send_by"
//                       value={formData.send_by || ''}
//                       onChange={handleChange}
//                       fullWidth
//                       required
//                       error={!!errors.send_by}
//                     >
//                       {users.map(user => (
//                         <MenuItem key={user.id} value={user.id}>
//                           {user.user?.first_name && user.user?.last_name
//                             ? `${user.user.first_name} ${user.user.last_name}`
//                             : user.user?.username || user.username || `User ID: ${user.id}`}
//                         </MenuItem>
//                       ))}
//                     </CustomSelect>
//                     {errors.send_by && <Typography color="error" variant="caption">{errors.send_by}</Typography>}
//                   </Grid>

//                   <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
//                     <CustomFormLabel htmlFor="send_to">Send To (Clinic)</CustomFormLabel>
//                     <CustomSelect
//                       labelId="send-to-label"
//                       id="send_to"
//                       name="send_to"
//                       value={formData.send_to || ''}
//                       onChange={handleChange}
//                       fullWidth
//                       required
//                       error={!!errors.send_to}
//                     >
//                       {clinics.map(clinic => (
//                         <MenuItem key={clinic.id} value={clinic.id}>
//                           {clinic.title}
//                         </MenuItem>
//                       ))}
//                     </CustomSelect>
//                     {errors.send_to && <Typography color="error" variant="caption">{errors.send_to}</Typography>}
//                   </Grid>

//                   <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
//                     <CustomFormLabel htmlFor="patient">Patient</CustomFormLabel>
//                     <CustomSelect
//                       labelId="patient-label"
//                       id="patient"
//                       name="patient"
//                       value={formData.patient || ''}
//                       onChange={handleChange}
//                       fullWidth
//                       required
//                       error={!!errors.patient}
//                     >
//                       {users.map(user => (
//                         <MenuItem key={user.id} value={user.id}>
//                           {user.user?.first_name && user.user?.last_name
//                             ? `${user.user.first_name} ${user.user.last_name}`
//                             : user.user?.username || user.username || `User ID: ${user.id}`}
//                         </MenuItem>
//                       ))}
//                     </CustomSelect>
//                     {errors.patient && <Typography color="error" variant="caption">{errors.patient}</Typography>}
//                   </Grid>
//                 </Grid>

//                 <Box display="flex" justifyContent="center" mt={3}>
//                   <Button
//                     type="submit"
//                     variant="contained"
//                     color="success"
//                     size="large"
//                     disabled={isSubmitting}
//                     sx={{ minWidth: 220 }}
//                   >
//                     {isSubmitting ? 'Submitting...' : 'Create Encounter'}
//                   </Button>
//                 </Box>
//               </Box>
//             </>
//           )}

//           {tabIndex === 1 && (
//             <Typography variant="body1" sx={{ mt: 3, textAlign: 'center' }}>
//               Create Transfer content goes here.
//             </Typography>
//           )}
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default Encounter;

import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router';
import axios from 'axios';
import {
  Box,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  Typography,
  Card,
  CardContent,
  Link,
  MenuItem,
  Alert,
  Tabs,
  Tab
} from '@mui/material';
import CustomTextField from 'src/components/forms/theme-elements/CustomTextField';
import CustomSelect from 'src/components/forms/theme-elements/CustomSelect';
import CustomFormLabel from 'src/components/forms/theme-elements/CustomFormLabel';

const Encounter = () => {
  
  // Encounter Form Data
  const [encounterFormData, setEncounterFormData] = useState({
    visit_id: '',
    visit_status: true,
    is_inpatient: false,
    send_by: '',
    send_to: '',
    patient: ''
  });

  // Transfer Form Data
  const [transferFormData, setTransferFormData] = useState({
    visit: '',
    transferred_by: '',
    in_patient_transfer: '',
    out_patient_transfer: ''
  });

  const [users, setUsers] = useState([]);
  const [clinics, setClinics] = useState([
    {id:1, title:'A&E'},
    {id:2, title:'GOPD'}
  ]);
  const [patients, setPatients] = useState([]);
  const [encounters, setEncounters] = useState([]);
  const [wards, setWards] = useState([
    {id: 1, title: 'ICU'},
    {id: 2, title: 'General Ward'},
    {id: 3, title: 'Emergency Ward'},
    {id: 4, title: 'Pediatric Ward'}
  ]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [tabIndex, setTabIndex] = useState(0);

  useEffect(() => {
    // Fetch users
    axios.get('http://127.0.0.1:8000/accountapi/user/')
      .then(res => {
        setUsers(res.data);
        setPatients(res.data);
      })
      .catch(err => console.error('Error fetching users:', err));

    // Fetch encounters for transfer form
    axios.get('http://127.0.0.1:8000/encounterapi/encounters/')
      .then(res => setEncounters(res.data))
      .catch(err => console.error('Error fetching encounters:', err));
  }, []);

  const handleEncounterChange = (e) => {
    if (e && e.target) {
      const { name, value, type, checked } = e.target;
      setEncounterFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));

      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ''
        }));
      }
    }
  };

  const handleTransferChange = (e) => {
    if (e && e.target) {
      const { name, value } = e.target;
      setTransferFormData(prev => ({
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

  const handleEncounterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();

      Object.keys(encounterFormData).forEach(key => {
        if (encounterFormData[key] !== '' && encounterFormData[key] !== null) {
          formDataToSend.append(key, encounterFormData[key]);
        }
      });

      const response = await axios.post(
        'http://127.0.0.1:8000/encounterapi/encounters/',
        formDataToSend,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Encounter creation successful:', response.data);
      setSubmitMessage('Encounter created successfully!');

      setEncounterFormData({
        visit_id: '',
        visit_status: true,
        is_inpatient: false,
        send_by: '',
        send_to: '',
        patient: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Encounter creation failed:', error);
      if (error.response) {
        if (error.response.status === 400) {
          const serverErrors = error.response.data;
          setErrors(serverErrors);
          setSubmitMessage('Please fix the errors below');
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
        } else {
          setSubmitMessage('Encounter creation failed. Please try again.');
        }
      } else {
        setSubmitMessage('Network error. Please check your connection and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTransferSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();

      Object.keys(transferFormData).forEach(key => {
        if (transferFormData[key] !== '' && transferFormData[key] !== null) {
          formDataToSend.append(key, transferFormData[key]);
        }
      });

      const response = await axios.post(
        'http://127.0.0.1:8000/encounterapi/transfer/',
        formDataToSend,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          }
        }
      );

      console.log('Transfer creation successful:', response.data);
      setSubmitMessage('Transfer created successfully!');

      setTransferFormData({
        visit: '',
        transferred_by: '',
        in_patient_transfer: '',
        out_patient_transfer: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Transfer creation failed:', error);
      if (error.response) {
        if (error.response.status === 400) {
          const serverErrors = error.response.data;
          setErrors(serverErrors);
          setSubmitMessage('Please fix the errors below');
        } else if (error.response.status === 401) {
          setSubmitMessage('Authentication failed. Please login again.');
        } else {
          setSubmitMessage('Transfer creation failed. Please try again.');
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
          <Tabs
            value={tabIndex}
            onChange={(e, newValue) => setTabIndex(newValue)}
            centered
            textColor="primary"
            indicatorColor="primary"
            sx={{ mb: 3 }}
          >
            <Tab label="Create Encounter" />
            <Tab label="Create Transfer" />
          </Tabs>

          {/* ENCOUNTER TAB */}
          {tabIndex === 0 && (
            <>
              <Link component={RouterLink} to="/forms/random-form">Register Patient</Link> <br />
              <Link component={RouterLink} to="/forms/registration">Go to User Registration</Link><br />
              <Link component={RouterLink} to="/forms/radiology">Go to Radiology</Link>
              <h2>Create New Encounter</h2>

              {submitMessage && (
                <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
                  {submitMessage}
                </Alert>
              )}

              <Box component="form" onSubmit={handleEncounterSubmit} width="100%">
                <Grid container spacing={2} sx={{ mt: 3 }}>
                  <Grid>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={encounterFormData.visit_status}
                          onChange={handleEncounterChange}
                          name="visit_status"
                        />
                      }
                      label="Visit Status"
                    />
                  </Grid>
                  <Grid>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={encounterFormData.is_inpatient}
                          onChange={handleEncounterChange}
                          name="is_inpatient"
                        />
                      }
                      label="Is Inpatient"
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <CustomFormLabel htmlFor="visit_id">Visit ID</CustomFormLabel>
                    <CustomTextField
                      id="visit_id"
                      name="visit_id"
                      type="number"
                      value={encounterFormData.visit_id}
                      onChange={handleEncounterChange}
                      placeholder="Enter visit ID"
                      variant="outlined"
                      fullWidth
                      required
                      error={!!errors.visit_id}
                      helperText={errors.visit_id}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <CustomFormLabel htmlFor="send_by">Send By</CustomFormLabel>
                    <CustomSelect
                      labelId="send-by-label"
                      id="send_by"
                      name="send_by"
                      value={encounterFormData.send_by || ''}
                      onChange={handleEncounterChange}
                      fullWidth
                      required
                      error={!!errors.send_by}
                    >
                      {users.map(user => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.user?.first_name && user.user?.last_name
                            ? `${user.user.first_name} ${user.user.last_name}`
                            : user.user?.username || user.username || `User ID: ${user.id}`}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.send_by && <Typography color="error" variant="caption">{errors.send_by}</Typography>}
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <CustomFormLabel htmlFor="send_to">Send To (Clinic)</CustomFormLabel>
                    <CustomSelect
                      labelId="send-to-label"
                      id="send_to"
                      name="send_to"
                      value={encounterFormData.send_to || ''}
                      onChange={handleEncounterChange}
                      fullWidth
                      required
                      error={!!errors.send_to}
                    >
                      {clinics.map(clinic => (
                        <MenuItem key={clinic.id} value={clinic.id}>
                          {clinic.title}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.send_to && <Typography color="error" variant="caption">{errors.send_to}</Typography>}
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <CustomFormLabel htmlFor="patient">Patient</CustomFormLabel>
                    <CustomSelect
                      labelId="patient-label"
                      id="patient"
                      name="patient"
                      value={encounterFormData.patient || ''}
                      onChange={handleEncounterChange}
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
                    {isSubmitting ? 'Submitting...' : 'Create Encounter'}
                  </Button>
                </Box>
              </Box>
            </>
          )}

          {/* TRANSFER TAB */}
          {tabIndex === 1 && (
            <>
              <Link component={RouterLink} to="/forms/encounter">Go to Encounter</Link> <br />
              <Link component={RouterLink} to="/forms/registration">Go to User Registration</Link><br />
              <Link component={RouterLink} to="/forms/radiology">Go to Radiology</Link>
              <h2>Create New Transfer</h2>

              {submitMessage && (
                <Alert severity={submitMessage.includes('successful') ? 'success' : 'error'} sx={{ mb: 2 }}>
                  {submitMessage}
                </Alert>
              )}

              <Box component="form" onSubmit={handleTransferSubmit} width="100%">
                <Grid container spacing={2} sx={{ mt: 3 }}>
                  <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                    <CustomFormLabel htmlFor="visit">Visit (Encounter)</CustomFormLabel>
                    <CustomSelect
                      labelId="visit-label"
                      id="visit"
                      name="visit"
                      value={transferFormData.visit || ''}
                      onChange={handleTransferChange}
                      fullWidth
                      required
                      error={!!errors.visit}
                    >
                      {encounters.map(encounter => (
                        <MenuItem key={encounter.id} value={encounter.id}>
                          Visit ID: {encounter.visit_id} - Patient: {
                            encounter.patient?.user?.first_name && encounter.patient?.user?.last_name
                              ? `${encounter.patient.user.first_name} ${encounter.patient.user.last_name}`
                              : 'Unknown Patient'
                          }
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.visit && <Typography color="error" variant="caption">{errors.visit}</Typography>}
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                    <CustomFormLabel htmlFor="transferred_by">Transferred By</CustomFormLabel>
                    <CustomSelect
                      labelId="transferred-by-label"
                      id="transferred_by"
                      name="transferred_by"
                      value={transferFormData.transferred_by || ''}
                      onChange={handleTransferChange}
                      fullWidth
                      required
                      error={!!errors.transferred_by}
                    >
                      {users.map(user => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.user?.first_name && user.user?.last_name
                            ? `${user.user.first_name} ${user.user.last_name}`
                            : user.user?.username || user.username || `User ID: ${user.id}`}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.transferred_by && <Typography color="error" variant="caption">{errors.transferred_by}</Typography>}
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                    <CustomFormLabel htmlFor="in_patient_transfer">Inpatient Transfer (Ward)</CustomFormLabel>
                    <CustomSelect
                      labelId="in-patient-transfer-label"
                      id="in_patient_transfer"
                      name="in_patient_transfer"
                      value={transferFormData.in_patient_transfer || ''}
                      onChange={handleTransferChange}
                      fullWidth
                      error={!!errors.in_patient_transfer}
                    >
                      <MenuItem value="">
                        <em>Select Ward (Optional)</em>
                      </MenuItem>
                      {wards.map(ward => (
                        <MenuItem key={ward.id} value={ward.id}>
                          {ward.title}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.in_patient_transfer && <Typography color="error" variant="caption">{errors.in_patient_transfer}</Typography>}
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                    <CustomFormLabel htmlFor="out_patient_transfer">Outpatient Transfer (Clinic)</CustomFormLabel>
                    <CustomSelect
                      labelId="out-patient-transfer-label"
                      id="out_patient_transfer"
                      name="out_patient_transfer"
                      value={transferFormData.out_patient_transfer || ''}
                      onChange={handleTransferChange}
                      fullWidth
                      error={!!errors.out_patient_transfer}
                    >
                      <MenuItem value="">
                        <em>Select Clinic (Optional)</em>
                      </MenuItem>
                      {clinics.map(clinic => (
                        <MenuItem key={clinic.id} value={clinic.id}>
                          {clinic.title}
                        </MenuItem>
                      ))}
                    </CustomSelect>
                    {errors.out_patient_transfer && <Typography color="error" variant="caption">{errors.out_patient_transfer}</Typography>}
                  </Grid>
                </Grid>

                <Box display="flex" justifyContent="center" mt={3}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={isSubmitting}
                    sx={{ minWidth: 220 }}
                  >
                    {isSubmitting ? 'Creating Transfer...' : 'Create Transfer'}
                  </Button>
                </Box>
              </Box>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Encounter;
