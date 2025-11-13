import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJobById } from '../lib/api';
import { Briefcase, MapPin, ArrowLeft, Loader2, Share2, Bookmark } from 'lucide-react';
import { toast } from 'sonner';

export default function JobDetailPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      setIsLoading(true);
      const jobData = await getJobById(id);
      setJob(jobData);
      setIsLoading(false);
    };
    fetchJob();
  }, [id]);

  const handleApply = () => {
    toast.success('Candidature envoyée !', {
      description: `Votre candidature pour le poste de ${job.title} a bien été prise en compte.`,
    });
  };

  if (isLoading) {
    return <div className="min-h-[60vh] flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>;
  }

  if (!job) {
    return <div className="min-h-[60vh] flex items-center justify-center text-center">
      <div>
        <h2 className="text-2xl font-bold mb-4">Offre non trouvée</h2>
        <p className="text-gray-600 mb-8">Cette offre d'emploi ne semble plus être disponible.</p>
        <Link to="/emplois" className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors">
          Retour aux offres
        </Link>
      </div>
    </div>;
  }

  return (
    <div className="bg-light py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link to="/emplois" className="flex items-center text-primary font-semibold mb-6 hover:underline">
          <ArrowLeft size={18} className="mr-2" />
          Retour à la recherche
        </Link>
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex flex-col sm:flex-row items-start mb-8">
            <img src={job.company.logo} alt={job.company.name} className="w-20 h-20 rounded-lg mr-6 mb-4 sm:mb-0 object-contain border p-1"/>
            <div>
              <h1 className="text-3xl font-bold text-dark">{job.title}</h1>
              <p className="text-xl text-gray-700">{job.company.name}</p>
              <div className="flex items-center text-gray-500 mt-2 text-sm">
                <MapPin size={16} className="mr-2" /> {job.location} 
                <span className="mx-2">|</span>
                <Briefcase size={16} className="mr-2" /> {job.type}
              </div>
            </div>
          </div>

          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <h2 className="text-xl font-bold text-dark mb-3">Description du poste</h2>
            <p>{job.description}</p>
            
            <h3 className="text-lg font-bold text-dark mt-6 mb-3">Responsabilités</h3>
            <ul>
              <li>Développer et maintenir des applications web responsives.</li>
              <li>Collaborer avec les équipes de design et de produit.</li>
              <li>Écrire du code propre, testable et bien documenté.</li>
              <li>Participer aux revues de code et au mentorat des juniors.</li>
            </ul>

            <h3 className="text-lg font-bold text-dark mt-6 mb-3">Qualifications requises</h3>
            <ul>
              <li>3+ ans d'expérience en développement frontend.</li>
              <li>Maîtrise de React, HTML, CSS et JavaScript (ES6+).</li>
              <li>Expérience avec les API RESTful.</li>
              <li>Bonne compréhension des principes de l'UI/UX.</li>
            </ul>
          </div>

          <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <button 
              onClick={handleApply}
              className="w-full sm:w-auto bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Postuler maintenant
            </button>
            <div className="flex items-center gap-4">
                <button className="p-3 rounded-full bg-light hover:bg-gray-200 transition-colors">
                    <Bookmark size={20} className="text-gray-600" />
                </button>
                 <button className="p-3 rounded-full bg-light hover:bg-gray-200 transition-colors">
                    <Share2 size={20} className="text-gray-600" />
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
