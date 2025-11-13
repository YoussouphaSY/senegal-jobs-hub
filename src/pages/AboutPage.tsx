import { Users, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            À Propos de <span className="text-orange-500">KaziConnect</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Notre mission est de connecter les talents africains avec des opportunités de carrière exceptionnelles sur tout le continent et au-delà.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border border-gray-200 rounded-lg">
            <div className="bg-orange-100 text-orange-500 rounded-full p-4 inline-flex mb-4">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Notre Mission</h3>
            <p className="text-gray-600">
              Faciliter la recherche d'emploi et le recrutement en Afrique grâce à une plateforme technologique innovante, intuitive et accessible à tous.
            </p>
          </div>
          <div className="p-8 border border-gray-200 rounded-lg">
            <div className="bg-orange-100 text-orange-500 rounded-full p-4 inline-flex mb-4">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Notre Vision</h3>
            <p className="text-gray-600">
              Devenir le principal catalyseur de la croissance professionnelle en Afrique, en construisant un écosystème où talents et entreprises prospèrent ensemble.
            </p>
          </div>
          <div className="p-8 border border-gray-200 rounded-lg">
            <div className="bg-orange-100 text-orange-500 rounded-full p-4 inline-flex mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Nos Valeurs</h3>
            <p className="text-gray-600">
              Intégrité, Innovation, Collaboration, et un engagement indéfectible envers le succès de nos utilisateurs, qu'ils soient candidats ou recruteurs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}