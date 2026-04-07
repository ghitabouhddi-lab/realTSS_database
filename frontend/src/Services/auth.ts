export const loginUser = async (email: string, password: string) => {
  const response = await fetch('http://localhost:8000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (response.status === 404) throw new Error('User does not exist');
  if (!response.ok) throw new Error('Invalid email or password');

  return response.json();
};

export const registerUser = async (name: string, email: string, password: string) => {
  const response = await fetch('http://localhost:8000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) throw new Error('Registration failed');
  return response.json();
};