import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Icons } from './Icons';
import { Mail, Phone, Menu, X } from 'lucide-react';

const mainNavLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/emplois', label: 'Emplois' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/entreprises', label: 'Entreprises' },
];

export default function Header() {
  const { user, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeLinkClass = 'text-orange-500 font-bold';
  const inactiveLinkClass = 'hover:text-orange-500 transition-colors';

  return (
    <header className='bg-white shadow-md sticky top-0 z-50'>
      {/* Top utility bar */}
      <div className='bg-gray-100 border-b border-gray-200'>
         <div className='container mx-auto px-4 sm:px-6 lg:px-8 h-10 flex justify-between items-center text-sm text-gray-600'>
            <div className='flex items-center gap-4'>
                <a href='mailto:contact@kaziconnect.com' className='flex items-center gap-1.5 hover:text-orange-500'>
                    <Mail className='w-4 h-4' />
                    <span>contact@kaziconnect.com</span>
                </a>
                <a href='tel:+221771234567' className='hidden sm:flex items-center gap-1.5 hover:text-orange-500'>
                    <Phone className='w-4 h-4' />
                    <span>+221 77 123 45 67</span>
                </a>
            </div>
            <div className='flex items-center gap-4'>
            {user ? (
              <div className='flex items-center gap-4'>
                <Link to='/profil' className='font-medium hover:text-orange-500'>
                  {user.name || user.email}
                </Link>
                <Button variant='outline' size='sm' onClick={signOut} className='border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white'>
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Button asChild size='sm' className='bg-orange-500 hover:bg-orange-600 text-white'>
                <Link to='/connexion'>Connexion</Link>
              </Button>
            )}
            </div>
         </div>
      </div>

      {/* Main navigation bar */}
      <nav className='container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center'>
        <Link to='/' className='flex items-center gap-2'>
          <Icons.logo className='h-8 w-auto text-orange-500' />
          <span className='text-2xl font-bold text-gray-800'>KaziConnect</span>
        </Link>

        <div className='hidden lg:flex items-center gap-8'>
          {mainNavLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => 
                `text-lg font-medium ${isActive ? activeLinkClass : inactiveLinkClass}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className='lg:hidden'>
            <Button variant='ghost' size='icon' onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
            </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className='lg:hidden bg-white border-t border-gray-200'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4'>
            {mainNavLinks.map(link => (
                <NavLink
                key={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                to={link.to}
                className={({ isActive }) => 
                    `text-lg font-medium p-2 rounded-md text-center ${isActive ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'}`
                }
                >
                {link.label}
                </NavLink>
            ))}
            </div>
        </div>
      )}
    </header>
  );
}