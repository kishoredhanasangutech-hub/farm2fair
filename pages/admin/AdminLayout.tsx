

import React, { useState } from 'react';
import { Outlet, Navigate, NavLink } from 'react-router-dom';
import AdminSidebar from '../../components/layout/AdminSidebar';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { Button } from '../../components/ui/Button';
import { MenuIcon, PackageIcon, ShoppingCartIcon, UsersIcon, LayoutDashboardIcon } from '../../components/icons';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetOverlay } from '../../components/ui/Sheet';
import { cn } from '../../lib/utils';

const navLinkClasses = 'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary';
const activeNavLinkClasses = 'bg-muted text-primary';

const AdminLayout = () => {
  const { currentUser, isLoading } = useAuth();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  if (isLoading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (!currentUser || currentUser.role !== UserRole.Admin) {
    return <Navigate to="/login" replace />;
  }

  const MobileNavLinks = () => (
    <nav className="grid gap-2 text-lg font-medium">
      <NavLink
        to="/dashboard/admin/overview"
        className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
        onClick={() => setIsSheetOpen(false)}
      >
        <LayoutDashboardIcon className="h-5 w-5" />
        Overview
      </NavLink>
      <NavLink
        to="/dashboard/admin/users"
        className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
        onClick={() => setIsSheetOpen(false)}
      >
        <UsersIcon className="h-5 w-5" />
        Users
      </NavLink>
      <NavLink
        to="/dashboard/admin/products"
        className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
        onClick={() => setIsSheetOpen(false)}
      >
        <PackageIcon className="h-5 w-5" />
        Products
      </NavLink>
      <NavLink
        to="/dashboard/admin/orders"
        className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
        onClick={() => setIsSheetOpen(false)}
      >
        <ShoppingCartIcon className="h-5 w-5" />
        Orders
      </NavLink>
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <AdminSidebar />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="md:hidden">
            <Button variant="outline" size="icon" onClick={() => setIsSheetOpen(true)}>
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetOverlay />
              <SheetContent>
                 <SheetHeader className="mb-6">
                    <SheetTitle>🌾 Admin Panel</SheetTitle>
                 </SheetHeader>
                 <MobileNavLinks />
              </SheetContent>
            </Sheet>
          </div>
          <div className="w-full flex-1">
              <h1 className="text-lg font-semibold hidden md:block">Millet Marketplace Dashboard</h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
