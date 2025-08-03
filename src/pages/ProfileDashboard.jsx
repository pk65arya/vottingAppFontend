import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [form, setForm] = useState({
    name: '',
    address: '',
    dob: '',
    voterId: '',
    faceData: '',
    idDocument: ''
  });
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('https://voting-app-g3i0.onrender.com/api/v1/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.data && res.data.data) {
          const profile = res.data.data;
          setForm({
            name: profile.name || '',
            address: profile.address || '',
            dob: profile.dob ? profile.dob.substring(0, 10) : '',
            voterId: profile.voterId || '',
            faceData: profile.faceData || '',
            idDocument: profile.idDocument || ''
          });
          setIsEditing(true);
        }
      } catch (err) {
        console.log('No profile found, create a new one');
        setIsEditing(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    const token = localStorage.getItem('token');

    try {
      const url = 'https://voting-app-g3i0.onrender.com/api/v1/profile';

      const res = await axios.post(url, form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Profile saved successfully!');
      setIsEditing(true);

      // Redirect after delay or immediately
      setTimeout(() => {
        navigate('/dashboard/vote');
      }, 1000);

    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.msg || 'Failed to save profile');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-white to-indigo-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          {isEditing ? 'Edit Profile' : 'Create Profile'}
        </h2>

        {message && <p className="text-center text-green-600 mb-4">{message}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            name="dob"
            value={form.dob}
            onChange={handleChange}
            type="date"
            required
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            required
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            name="voterId"
            value={form.voterId}
            onChange={handleChange}
            placeholder="Voter ID"
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            name="faceData"
            value={form.faceData}
            onChange={handleChange}
            placeholder="Face Data (base64 or URL)"
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            name="idDocument"
            value={form.idDocument}
            onChange={handleChange}
            placeholder="ID Document URL"
            className="p-3 border border-gray-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-200"
        >
          {isEditing ? 'Update Profile' : 'Create Profile'}
        </button>
      </form>
    </div>
  );
}

export default Dashboard;
