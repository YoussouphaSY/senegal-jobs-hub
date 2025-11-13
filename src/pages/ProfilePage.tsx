import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, MapPin, Loader2, Edit, Briefcase, GraduationCap, Award, Building } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

// Mock data enrichment
const profileAdditions = {
  'contact@kaziconnect.com': {
    experiences: [
      { role: 'Développeur Frontend Senior', company: 'Asante Tech', period: '2020 - Présent', type: 'Temps plein' },
      { role: 'Développeur Web', company: 'Zuri Creatives', period: '2018 - 2020', type: 'Temps plein' },
    ],
    education: [
      { degree: 'Master en Informatique', school: 'Université Panafricaine', period: '2016 - 2018' },
      { degree: 'Licence en Génie Logiciel', school: 'Institut de Technologie de Dakar', period: '2013 - 2016' },
    ],
    certifications: [
      { name: 'React Advanced Certified', authority: 'Scrimba', date: '2023' },
      { name: 'Tailwind CSS Expert', authority: 'Udemy', date: '2022' },
    ]
  }
};

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [fullProfile, setFullProfile] = useState(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast.error('Vous devez être connecté pour accéder à cette page.');
      navigate('/connexion');
    }
    if (user) {
      const additionalData = profileAdditions[user.email] || { experiences: [], education: [], certifications: [] };
      setFullProfile({ 
        ...user,
        ...additionalData,
        name: user.name || 'Utilisateur KaziConnect',
        email: user.email || 'Non spécifié',
        avatarUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6d006121-a994-4eb0-a799-4dfcf64e16cf/user-avatar-placeholder-2v0x0m1-1762908251806.webp',
        location: user.profile?.location || 'Dakar, Sénégal',
        title: user.profile?.title || 'Développeur Full-Stack',
        bio: user.profile?.bio || 'Passionné par la création de solutions web innovantes et la promotion de la technologie en Afrique. Expérimenté en React, Node.js et dans l\'écosystème cloud.',
        skills: user.profile?.skills || ['React', 'Node.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
       });
    }
  }, [isLoading, isAuthenticated, navigate, user]);

  if (isLoading || !fullProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 animate-spin text-orange-500" />
      </div>
    );
  }

  const Card = ({ children, className }) => <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>{children}</div>;
  const CardHeader = ({ children, className }) => <h2 className={`text-2xl font-bold text-gray-800 mb-4 flex items-center ${className}`}>{children}</h2>;

  return (
    <div className="bg-gray-50 min-h-screen py-8 sm:py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="text-center">
              <img 
                src={fullProfile.avatarUrl} 
                alt="Avatar de l'utilisateur"
                className="w-32 h-32 rounded-full mb-4 mx-auto border-4 border-orange-500 shadow-lg"
              />
              <h1 className="text-3xl font-bold text-gray-800">{fullProfile.name}</h1>
              <p className="text-lg text-orange-500 font-medium mt-1">{fullProfile.title}</p>
              <div className="mt-4 text-gray-500 flex items-center justify-center text-sm">
                <MapPin size={14} className="mr-2"/>{fullProfile.location}
              </div>
              <div className="mt-2 text-gray-500 flex items-center justify-center text-sm">
                <Mail size={14} className="mr-2"/>{fullProfile.email}
              </div>
              <button 
                onClick={() => toast.info('La mise à jour du profil sera bientôt disponible !')}
                className="mt-6 bg-orange-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-orange-600 transition-transform transform hover:scale-105 flex items-center justify-center mx-auto w-full"
              >
                <Edit size={16} className="mr-2" />
                Mettre à jour le profil
              </button>
            </Card>
            <Card>
              <CardHeader><Award size={22} className="mr-3 text-orange-500"/>Compétences</CardHeader>
              <div className="flex flex-wrap gap-2">
                {fullProfile.skills.map(skill => (
                  <span key={skill} className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>À propos de moi</CardHeader>
              <p className="text-gray-600 leading-relaxed">{fullProfile.bio}</p>
            </Card>
            
            <Card>
              <CardHeader><Briefcase size={22} className="mr-3 text-orange-500"/>Expérience Professionnelle</CardHeader>
              <div className="space-y-6 border-l-2 border-orange-500/20 pl-6">
                {fullProfile.experiences.map((exp, index) => (
                  <div key={index} className="relative">
                     <div className="absolute -left-[34px] top-1.5 h-4 w-4 rounded-full bg-orange-500 border-4 border-gray-50"></div>
                    <p className="font-semibold text-lg text-gray-800">{exp.role}</p>
                    <p className="text-md text-gray-600 flex items-center"><Building size={14} className="mr-2"/>{exp.company}</p>
                    <p className="text-sm text-gray-400 mt-1">{exp.period} · {exp.type}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader><GraduationCap size={22} className="mr-3 text-orange-500"/>Éducation</CardHeader>
               <div className="space-y-6 border-l-2 border-orange-500/20 pl-6">
                {fullProfile.education.map((edu, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[34px] top-1.5 h-4 w-4 rounded-full bg-orange-500 border-4 border-gray-50"></div>
                    <p className="font-semibold text-lg text-gray-800">{edu.degree}</p>
                    <p className="text-md text-gray-600">{edu.school}</p>
                    <p className="text-sm text-gray-400 mt-1">{edu.period}</p>
                  </div>
                ))}
              </div>
            </Card>
             <Card>
              <CardHeader><Award size={22} className="mr-3 text-orange-500"/>Certifications</CardHeader>
              <div className="space-y-4">
                {fullProfile.certifications.map((cert, index) => (
                  <div key={index}>
                    <p className="font-semibold text-md text-dark">{cert.name}</p>
                    <p className="text-sm text-gray-500">{cert.authority} - {cert.date}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
