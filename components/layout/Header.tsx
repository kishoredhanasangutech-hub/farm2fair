import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { SunIcon, MoonIcon, ShoppingCartIcon, SettingsIcon } from '../icons';
import { cn } from '../../lib/utils';

const Header = () => {
  const { theme, setTheme } = useTheme();
  const { currentUser, logout } = useAuth();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  
  const NavItems = () => {
    const linkClass = ({isActive}: {isActive: boolean}) => cn(
        "text-sm font-medium text-muted-foreground transition-colors hover:text-primary",
        isActive && "text-primary"
    );
    return (
        <>
            <NavLink to="/marketplace" className={linkClass}>Marketplace</NavLink>
            <NavLink to="/community" className={linkClass}>Community</NavLink>
            {currentUser && (
              <NavLink to={`/dashboard/${currentUser.role}`} className={linkClass}>Dashboard</NavLink>
            )}
        </>
    );
  };


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        {/* Left side: Logo + Nav */}
        <div className="flex items-center gap-6">
          <NavLink to="/" className="flex items-center space-x-2">
            <span className="font-bold">🌾 Millet Marketplace</span>
          </NavLink>
          <nav className="flex items-center gap-6">
            <NavItems />
          </nav>
        </div>

        {/* Right side: Actions + User */}
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          <NavLink to="/cart">
            <Button variant="ghost" size="icon">
              <ShoppingCartIcon className="h-5 w-5" />
            </Button>
          </NavLink>
          
          {currentUser ? (
           <div className="flex items-center space-x-2">
              <NavLink to="/settings" className="flex items-center gap-2 hover:bg-accent p-1 rounded-md">
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-8 h-8 rounded-full" />
                <span className="hidden sm:inline text-sm font-medium">{currentUser.name}</span>
              </NavLink>
              <NavLink to="/settings" aria-label="Settings">
                  <Button variant="ghost" size="icon">
                      <SettingsIcon className="h-5 w-5" />
                  </Button>
              </NavLink>
              <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
           </div>
          ) : (
              <div className="flex items-center space-x-2">
                  <NavLink to="/login">
                      <Button>Login</Button>
                  </NavLink>
                  <NavLink to="/signup">
                      <Button>Sign Up</Button>
                  </NavLink>
              </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;