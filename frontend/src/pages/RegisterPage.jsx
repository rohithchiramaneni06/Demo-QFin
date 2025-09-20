import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';

function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    dob: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // ✅ Basic validation
    const requiredFields = ['name', 'email', 'password', 'confirmPassword'];
    for (let field of requiredFields) {
      if (!form[field]) {
        setError(`Please fill in your ${field.replace(/([A-Z])/g, ' $1')}`);
        return;
      }
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // ✅ Prepare payload (adjust keys to match backend)
    const payload = {
      username: form.name,
      email: form.email,
      phone_number: form.phone || null,
      password: form.password,
      dob: form.dob || null
    };

    setLoading(true);
    try {
      await authService.register(payload);

      alert('Registration successful! Please login with your credentials.');
      navigate('/login'); // ✅ safer than '/'
    } catch (err) {
      console.error('Registration failed:', err);
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f0f4f8] via-[#e2ecf3] to-[#d6e4f0]">
      <form
        onSubmit={handleRegister}
        className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md transition-all duration-300"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-[#1e3a8a]">
          Create Your QFIN Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="date"
          value={form.dob}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4"
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          className="w-full bg-[#1e3a8a] text-white py-2 rounded-md hover:bg-[#1c2f6e] transition duration-300"
          disabled={loading}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>

        <p className="text-sm mt-4 text-center text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-[#1e3a8a] font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
