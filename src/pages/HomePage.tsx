import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
  { id: 1, value: 3000, suffix: '+', label: 'Offres d’emploi' },
  { id: 2, value: 250, suffix: '+', label: 'Entreprises partenaires' },
  { id: 3, value: 10000, suffix: '+', label: 'Candidats inscrits' },
  { id: 4, value: 1, prefix: '', suffix: 'M+', label: 'Interactions' },
];

const StatCounter = ({ value, prefix, suffix, duration = 2 }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <span ref={ref}>
      {inView ? <CountUp start={0} end={value} duration={duration} prefix={prefix} suffix={suffix} separator=',' /> : '0'}
    </span>
  );
};

export default function HomePage() {
  return (
    <div className='flex flex-col min-h-screen'>
      {/* Hero Section with Video Background */}
      <section className='relative h-[60vh] md:h-[70vh] lg:h-screen text-white flex items-center justify-center'>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className='absolute top-0 left-0 w-full h-full object-cover z-0'
          poster='https://images.pexels.com/photos/7644955/pexels-photo-7644955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
        >
          <source src='https://videos.pexels.com/video-files/8254536/8254536-hd_1920_1080_25fps.mp4' type='video/mp4' />
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>
        <div className='absolute top-0 left-0 w-full h-full bg-black/50 z-10'></div>
        <div className='relative z-20 text-center p-4'>
          <h1 className='text-4xl md:text-6xl font-extrabold tracking-tight mb-4'>
            Trouvez le Job de Vos Rêves en Afrique
          </h1>
          <p className='text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-8'>
            KaziConnect est la plateforme N°1 pour connecter les talents aux opportunités professionnelles sur le continent.
          </p>
          <form className='max-w-xl mx-auto flex gap-2 bg-white/20 backdrop-blur-sm p-2 rounded-lg'>
            <Input
              type='text'
              placeholder='Poste, mot-clé, ou entreprise'
              className='bg-transparent border-none text-white placeholder:text-gray-300 focus:ring-0 focus:ring-offset-0 text-lg'
            />
            <Button type='submit' className='bg-orange-500 hover:bg-orange-600 text-white px-6'>
              <Search className='h-5 w-5 mr-2' />
              Rechercher
            </Button>
          </form>
        </div>
      </section>

      {/* Stats Section */}
      <section className='bg-gray-50 py-16 sm:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
            {stats.map(stat => (
              <div key={stat.id} className='p-4'>
                <p className='text-4xl sm:text-5xl font-extrabold text-orange-500'>
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className='text-base sm:text-lg font-medium text-gray-600 mt-2'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other sections can follow */}
    </div>
  );
}
