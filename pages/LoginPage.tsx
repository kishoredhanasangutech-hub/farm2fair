
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);
    
    const user = await login(email, password);
    
    if (!user) {
      setError('Invalid credentials. Please try again.');
    }
    setIsLoggingIn(false);
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email below to login to your account. <br/>
            (e.g., priya@example.com or admin@millet.com)
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
            <fieldset disabled={isLoggingIn}>
                <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <label htmlFor="email">Email</label>
                    <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="grid gap-2">
                    <label htmlFor="password">Password</label>
                    <Input 
                        id="password" 
                        type="password" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                </CardContent>
                <CardFooter>
                <Button type="submit" className="w-full">
                    {isLoggingIn ? 'Signing In...' : 'Sign in'}
                </Button>
                </CardFooter>
            </fieldset>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
