
import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { LayoutDashboardIcon, UsersIcon, PackageIcon, ShoppingCartIcon } from '../icons';

const navLinkClasses = 'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary';
const activeNavLinkClasses = 'bg-muted text-primary';

const AdminSidebar = () => {
  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <NavLink to="/" className="flex items-center gap-2 font-semibold">
             <span className="">🌾 Admin Panel</span>
          </NavLink>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <NavLink
              to="/dashboard/admin/overview"
              className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
            >
              <LayoutDashboardIcon className="h-4 w-4" />
              Overview
            </NavLink>
            <NavLink
              to="/dashboard/admin/users"
              className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
            >
              <UsersIcon className="h-4 w-4" />
              Users
            </NavLink>
            <NavLink
              to="/dashboard/admin/products"
              className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
            >
              <PackageIcon className="h-4 w-4" />
              Products
            </NavLink>
             <NavLink
              to="/dashboard/admin/orders"
              className={({ isActive }) => cn(navLinkClasses, isActive && activeNavLinkClasses)}
            >
              <ShoppingCartIcon className="h-4 w-4" />
              Orders
            </NavLink>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;