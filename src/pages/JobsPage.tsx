import { useState, useMemo } from 'react';
import { jobs } from '../data/jobs';
import { Search, MapPin } from 'lucide-react';
import JobDetailModal from '../components/JobDetailModal';

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const titleMatch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
      const companyMatch = job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const locationMatch = job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return (titleMatch || companyMatch) && locationMatch;
    });
  }, [searchTerm, locationFilter]);

  const handleJobClick = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <header className='bg-white shadow-sm sticky top-0 z-10'>
        <div className='container mx-auto px-4 py-6'>
          <h1 className='text-4xl font-extrabold text-gray-800'>Trouver l\'emploi de vos rêves</h1>
          <p className='mt-2 text-gray-600'>Parcourez des centaines d'offres d'emploi en Afrique.</p>
          
          <div className='mt-6 flex flex-col md:flex-row gap-4'>
            <div className='relative flex-grow'>
              <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' size={20} />
              <input 
                type='text'
                placeholder='Rechercher par titre ou entreprise...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition'
              />
            </div>
            <div className='relative flex-grow'>
              <MapPin className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' size={20} />
              <input 
                type='text'
                placeholder='Filtrer par lieu...'
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className='w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition'
              />
            </div>
          </div>
        </div>
      </header>

      <main className='container mx-auto px-4 py-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {filteredJobs.map(job => (
            <div 
              key={job.id} 
              className='bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col' 
              onClick={() => handleJobClick(job)}
            >
              <div className='p-6 flex-grow'>
                <div className='flex items-start space-x-4'>
                  <img src={job.logoUrl} alt={`${job.company} logo`} className='w-16 h-16 object-contain rounded-md border p-1' />
                  <div>
                    <h2 className='text-xl font-bold text-gray-800'>{job.title}</h2>
                    <p className='text-gray-600'>{job.company}</p>
                  </div>
                </div>
                <div className='mt-4 flex items-center text-gray-500 text-sm'>
                  <MapPin size={16} className='mr-2' />
                  <span>{job.location}</span>
                </div>
              </div>
              <div className='bg-gray-50 px-6 py-3 rounded-b-lg text-right'>
                 <span className='text-orange-500 font-semibold'>Voir détails</span>
              </div>
            </div>
          ))}
        </div>
        {filteredJobs.length === 0 && (
          <div className='text-center py-16'>
            <p className='text-xl text-gray-500'>Aucune offre d\'emploi ne correspond à votre recherche.</p>
          </div>
        )}
      </main>

      <JobDetailModal job={selectedJob} onClose={handleCloseModal} />
    </div>
  );
}
