
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const NotFoundPage = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-extrabold text-primary mb-4">404</h1>
      <h2 className="text-3xl font-bold tracking-tight mb-2">Page Not Found</h2>
      <p className="text-lg text-muted-foreground mb-8">
        Sorry, we couldn't find the page you're looking for.
      </p>
      <NavLink to="/">
        <Button size="lg">Go back to Homepage</Button>
      </NavLink>
    </div>
  );
};

export default NotFoundPage;
