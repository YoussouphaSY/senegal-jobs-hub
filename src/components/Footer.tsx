import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Icons } from './Icons';

export default function Footer() {
  return (
    <footer className='bg-slate-50 border-t border-slate-200'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          <div className='md:col-span-1'>
            <Link to='/' className='flex items-center gap-2 text-xl font-bold text-slate-800 mb-4'>
              <Icons.logo className='h-7 w-7 text-orange-500' />
              KaziConnect
            </Link>
            <p className='text-slate-600 text-sm'>Votre carrière commence ici. <br /> Connecter les talents africains aux opportunités.</p>
            <div className='flex space-x-4 mt-6'>
              <a href='#' className='text-slate-500 hover:text-orange-500'><Github size={20} /></a>
              <a href='#' className='text-slate-500 hover:text-orange-500'><Twitter size={20} /></a>
              <a href='#' className='text-slate-500 hover:text-orange-500'><Linkedin size={20} /></a>
            </div>
          </div>
          <div>
            <h3 className='font-semibold text-slate-800 mb-4'>Candidats</h3>
            <ul className='space-y-2'>
              <li><Link to='/emplois' className='text-slate-600 hover:text-orange-500 text-sm'>Trouver un emploi</Link></li>
              <li><Link to='/profil' className='text-slate-600 hover:text-orange-500 text-sm'>Mon profil</Link></li>
              <li><Link to='/connexion' className='text-slate-600 hover:text-orange-500 text-sm'>Créer une alerte</Link></li>
            </ul>
          </div>
          <div>
            <h3 className='font-semibold text-slate-800 mb-4'>Entreprises</h3>
            <ul className='space-y-2'>
              <li><Link to='/entreprises' className='text-slate-600 hover:text-orange-500 text-sm'>Publier une offre</Link></li>
              <li><Link to='/entreprises' className='text-slate-600 hover:text-orange-500 text-sm'>Notre solution RH</Link></li>
              <li><Link to='/connexion' className='text-slate-600 hover:text-orange-500 text-sm'>Tableau de bord</Link></li>
            </ul>
          </div>
          <div>
            <h3 className='font-semibold text-slate-800 mb-4'>KaziConnect</h3>
            <ul className='space-y-2'>
              <li><Link to='/a-propos' className='text-slate-600 hover:text-orange-500 text-sm'>À propos</Link></li>
              <li><Link to='#' className='text-slate-600 hover:text-orange-500 text-sm'>Contact</Link></li>
              <li><Link to='#' className='text-slate-600 hover:text-orange-500 text-sm'>Presse</Link></li>
            </ul>
          </div>
        </div>
        <div className='mt-12 border-t border-slate-200 pt-8 flex flex-col sm:flex-row justify-between items-center'>
          <p className='text-sm text-slate-500'>&copy; {new Date().getFullYear()} KaziConnect. Tous droits réservés.</p>
          <p className='text-sm text-slate-500 mt-4 sm:mt-0'>Fait avec ❤️ en Afrique.</p>
        </div>
      </div>
    </footer>
  );
}