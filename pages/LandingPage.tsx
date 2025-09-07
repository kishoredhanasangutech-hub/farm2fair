
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const LandingPage = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-20">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-green-600">
          Empowering Millet Farmers, Nourishing the Nation.
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
          A direct-to-consumer marketplace connecting you with the finest millet grains from local farmers. Fair prices, authentic products, and a healthier you.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <NavLink to="/marketplace">
            <Button size="lg" className="w-full sm:w-auto">Shop Now</Button>
          </NavLink>
          <NavLink to="/dashboard/farmer">
             <Button size="lg" className="w-full sm:w-auto">Sell Your Product</Button>
          </NavLink>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Why Choose Millet Marketplace?</h2>
          <p className="text-muted-foreground mt-2">The future of farming and healthy eating starts here.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-2">Direct From Farm</h3>
            <p className="text-muted-foreground">Eliminate middlemen. Get fresh, high-quality millets directly from the farmers who grow them.</p>
          </div>
          <div className="text-center p-6 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-muted-foreground">Our smart platform helps farmers with dynamic pricing and demand forecasting to maximize their earnings.</p>
          </div>
          <div className="text-center p-6 border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-2">Traceability & Trust</h3>
            <p className="text-muted-foreground">Scan a QR code on each product to know its origin, journey, and the farmer behind it.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
