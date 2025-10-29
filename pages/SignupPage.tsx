
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { User } from '../types';

const SignupPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'lawyer'>('user');
  const [experience, setExperience] = useState('');
  const [avgFee, setAvgFee] = useState('');

  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();
  
  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'lawyer') {
        navigate('/lawyer-dashboard');
      } else {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || (role === 'lawyer' && (!experience || !avgFee))) {
        setError('All fields are required.');
        return;
    }
    setError('');
    // Simulate user creation and login
    console.log('Creating user:', { name, email, password, role });
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
    };

    if (role === 'lawyer') {
      newUser.experience = parseInt(experience, 10);
      newUser.avgFee = parseInt(avgFee, 10);
    }
    
    login(newUser);

    if (newUser.role === 'lawyer') {
      navigate('/lawyer-dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-brand-primary">
            Create a new account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link to="/login" className="font-medium text-brand-secondary hover:text-brand-primary">
              sign in to your existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <Input 
              id="name"
              label="Full Name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input 
              id="email-address"
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input 
              id="password"
              label="Password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
             <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
              <select 
                id="role" 
                name="role" 
                value={role}
                onChange={(e) => setRole(e.target.value as 'user' | 'lawyer')}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm rounded-md bg-white text-gray-900"
              >
                <option value="user">I am looking for a lawyer</option>
                <option value="lawyer">I am a lawyer</option>
              </select>
            </div>
            {role === 'lawyer' && (
              <>
                <Input
                  id="experience"
                  label="Years of Experience"
                  name="experience"
                  type="number"
                  required
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
                <Input
                  id="avgFee"
                  label="Average Consultation Fee (INR)"
                  name="avgFee"
                  type="number"
                  required
                  value={avgFee}
                  onChange={(e) => setAvgFee(e.target.value)}
                />
              </>
            )}
          </div>
          
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          <div>
            <Button type="submit">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;