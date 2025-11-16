import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// logging out of account
export default function Logout() {
  const navigate = useNavigate();

  // removing sign in token
  useEffect(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    //redirect user
    navigate('/signup', { replace: true });}, [navigate])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-lg font-medium">Logging out...</p>
    </div>
  )
}