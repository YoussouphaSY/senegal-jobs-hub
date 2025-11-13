import React, { useState, useEffect } from 'react';
import { getCompanies } from '../lib/api';
import { Building, MapPin, Users } from 'lucide-react';

type Company = {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  size: number;
};

export default function CompanyPage() {
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      const allCompanies = await getCompanies();
      setCompanies(allCompanies);
    };
    fetchCompanies();
  }, []);

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900">Nos Entreprises Partenaires</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez les entreprises innovantes qui recrutent les meilleurs talents en Afrique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map(company => (
            <div key={company.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-full mr-4 object-contain"/>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{company.name}</h2>
                    <p className="text-orange-500 font-semibold">{company.industry}</p>
                  </div>
                </div>
                <div className="space-y-2 text-gray-600">
                   <div className="flex items-center">
                     <MapPin size={16} className="mr-2 text-gray-400" />
                     <span>{company.location}</span>
                   </div>
                   <div className="flex items-center">
                     <Users size={16} className="mr-2 text-gray-400" />
                     <span>{company.size} employés</span>
                   </div>
                </div>
              </div>
              <div className="bg-gray-50 p-4 text-center">
                 <a href="#" className="text-orange-500 font-semibold hover:text-orange-600">Voir les offres d'emploi</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}