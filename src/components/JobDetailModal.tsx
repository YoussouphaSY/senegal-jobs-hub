import { X, MapPin, Building, Briefcase, Info } from 'lucide-react';

const JobDetailModal = ({ job, onClose }) => {
  if (!job) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4'>
      <div className='bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
        <div className='p-6 relative'>
          <button onClick={onClose} className='absolute top-4 right-4 text-gray-500 hover:text-gray-800'>
            <X size={24} />
          </button>
          <div className='flex items-start space-x-6'>
            <img src={job.logoUrl} alt={`${job.company} logo`} className='w-24 h-24 object-contain rounded-md border p-2' />
            <div>
              <h2 className='text-3xl font-bold text-gray-800'>{job.title}</h2>
              <p className='text-xl text-gray-600'>{job.company}</p>
            </div>
          </div>

          <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700'>
            <div className='flex items-center space-x-2'>
              <MapPin className='text-orange-500' size={20} />
              <span>{job.location}</span>
            </div>
            <div className='flex items-center space-x-2'>
              <Briefcase className='text-orange-500' size={20} />
              <span>{job.type}</span>
            </div>
            <div className='flex items-center space-x-2'>
              <Building className='text-orange-500' size={20} />
              <span>{job.category}</span>
            </div>
          </div>

          <div className='mt-8'>
            <h3 className='text-xl font-semibold text-gray-800 mb-3 flex items-center'><Info size={20} className='mr-2 text-orange-500'/> Description du poste</h3>
            <p className='text-gray-600 whitespace-pre-wrap'>{job.description}</p>
          </div>

          <div className='mt-8 text-center'>
            <button className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300'>
              Postuler maintenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailModal;