import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import PatientList from '../pages/patients/PatientList';
import PatientDashboard from '../pages/patients/PatientDashboard';
import AppointmentList from '../pages/appointments/AppointmentList';
import CreateLabTest from '../pages/lab/CreateLabTest';
import StaffRegistration from '../pages/registration/StaffRegistration';
import PatientRegistration from '../pages/registration/PatientRegistration';
import CreateRadiologyTest from '../pages/radiology/CreateRadiologyTest';
import CreateRadiologyRequest from '../pages/radiology/CreateRadiologyRequest';
import CreateTriage from '../pages/triage/CreateTriage';
import UserPreview from '../pages/userpreview';

function AppRoute({baseURL}) {
  return (
    <div className="app-body">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/staff-registration" element={<StaffRegistration baseURL={baseURL}/>}/>
        <Route path="/patient-registration" element={<PatientRegistration baseURL={baseURL}/>}/>
        <Route path="/patient-list" element={<PatientList baseURL={baseURL} />} />
        <Route path="/patient-dashboard" element={<PatientDashboard baseURL={baseURL} />} />
        <Route path="/appointment-list" element={<AppointmentList baseURL={baseURL} />} />
        <Route path="/create-lab-test" element={<CreateLabTest baseURL={baseURL} />} />
        <Route path="/create-radiology-test" element={<CreateRadiologyTest baseURL={baseURL} />} />
        <Route path="/create-radiology-request" element={<CreateRadiologyRequest baseURL={baseURL} />} />
        <Route path="/create-triage" element={<CreateTriage baseURL={baseURL} />} />
        <Route path="/user-preview" element={<UserPreview baseURL={baseURL}/>}/>
      </Routes>
    </div>
  );
}

export default AppRoute;