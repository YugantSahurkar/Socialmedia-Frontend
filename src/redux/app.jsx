import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Profile from './Profile';
import EditProfile from './EditProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
