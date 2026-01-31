import PublicLayout from '../components/PublicLayout';
import Card from '../components/Card';
import Chatbot from '../components/Chatbot';
import ScrollToTop from '../components/ScrollToTop';

const APropos = () => {
  return (
    <PublicLayout>
      {/* Header Rouge */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-500 to-red-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-center leading-tight">À Propos de la Croix-Rouge du Cameroun</h1>
          <p className="text-lg sm:text-xl md:text-2xl text-center max-w-3xl mx-auto">Au service de l'humanité depuis 1960</p>
        </div>
      </section>

      {/* Qui Sommes-Nous */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-red-600 text-center mb-16">Qui Sommes-Nous ?</h2>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative">
              <img src="/images/presidenteCRC 1 (1).png" alt="Équipe CRC" className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-red-600 text-white p-4 sm:p-6 rounded-xl shadow-xl">
                <p className="text-3xl sm:text-4xl font-bold">60+</p>
                <p className="text-sm">Ans d'engagement</p>
              </div>
            </div>
            <div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                La Croix-Rouge du Cameroun (CRC) est une organisation humanitaire nationale reconnue d'utilité publique par la loi du Cameroun. Membre du Mouvement international de la Croix-Rouge et du Croissant-Rouge, elle intervient dans tous les domaines de la santé, de l'action humanitaire et du développement communautaire.
              </p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                Forte de plus de <span className="font-bold text-red-600">10 000 volontaires actifs</span> répartis dans les 10 régions du Cameroun, la CRC œuvre quotidiennement pour soulager la souffrance humaine et améliorer les conditions de vie des populations les plus vulnérables.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-50 p-3 sm:p-4 rounded-lg border-l-4 border-red-500">
                  <p className="text-2xl sm:text-3xl font-bold text-red-600">500K+</p>
                  <p className="text-gray-700 text-xs sm:text-sm">Bénéficiaires par an</p>
                </div>
                <div className="bg-red-50 p-3 sm:p-4 rounded-lg border-l-4 border-red-500">
                  <p className="text-2xl sm:text-3xl font-bold text-red-600">10</p>
                  <p className="text-gray-700 text-xs sm:text-sm">Régions couvertes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Vision */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-red-600 text-center mb-12">Notre Vision</h2>
          <Card className="bg-white border-2 border-red-300 hover:border-red-500 hover:shadow-2xl transition-all duration-300 p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-red-600"></div>
            <p className="text-gray-800 text-xl italic leading-relaxed pl-6">
              "Être la principale organisation humanitaire au Cameroun, reconnue pour son excellence dans la prévention et l'atténuation de la souffrance humaine, et pour sa capacité à mobiliser le pouvoir de l'humanité au service des plus vulnérables, dans le respect de la dignité humaine."
            </p>
          </Card>
          <div className="mt-8 text-center">
            <img src="/images/presidenteCRC 1 (1).png" alt="Présidente CRC" className="w-64 h-64 object-cover rounded-lg shadow-lg mx-auto" />
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-12">Notre Histoire</h2>
          <p className="text-center text-gray-600 mb-12">Plus de 60 ans au service de l'humanité</p>
          
          <div className="max-w-3xl mx-auto">
            {/* Timeline */}
            <div className="relative">
              {/* Ligne verticale */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-300"></div>
              
              {/* Events */}
              <div className="space-y-12">
                <div className="relative">
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <Card className="bg-pink-50 mt-4 p-6">
                    <h3 className="text-xl font-bold text-red-600 mb-2">09 Janvier 1962</h3>
                    <p className="text-gray-700">
                      Reconnaissance par le gouvernement camerounais. Création officielle de la société nationale avec statuts validés.
                    </p>
                  </Card>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <Card className="bg-pink-50 mt-4 p-6">
                    <h3 className="text-xl font-bold text-red-600 mb-2">1963</h3>
                    <p className="text-gray-700">
                      Reconnaissance du Mouvement international de la Croix-Rouge et du Croissant-Rouge.
                    </p>
                  </Card>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <Card className="bg-pink-50 mt-4 p-6">
                    <h3 className="text-xl font-bold text-red-600 mb-2">16 Mai 2012</h3>
                    <p className="text-gray-700">
                      Signature de la convention de coopération entre l'État et la CRC. Renforcement du rôle auxiliaire du Gouvernement de la République du Cameroun.
                    </p>
                  </Card>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center z-10">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <Card className="bg-pink-50 mt-4 p-6">
                    <h3 className="text-xl font-bold text-red-600 mb-2">31 Mars 2020</h3>
                    <p className="text-gray-700">
                      Renouvellement de la Reconnaissance d'utilité publique de la Croix-Rouge Camerounaise à la mobilisation nationale contre le COVID-19.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Missions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-12">Nos Missions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-red-300 text-center">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-6">
                ❤️
              </div>
              <h3 className="text-xl font-bold mb-4">Assistance Humanitaire</h3>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Fournition premiers secours</li>
                <li>• Distribution de vivres</li>
                <li>• Prévention des lois de sang</li>
                <li>• Lutte contre les maladies</li>
                <li>• Mobilisation et dissémination</li>
              </ul>
            </Card>

            <Card className="border-2 border-red-300 text-center">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-6">
                🩹
              </div>
              <h3 className="text-xl font-bold mb-4">Santé Communautaire</h3>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Aide d'urgence</li>
                <li>• Assistance aux réfugiés</li>
                <li>• Rétablissement contact familial</li>
                <li>• Distribution médicaments</li>
                <li>• Gestion de catastrophes</li>
              </ul>
            </Card>

            <Card className="border-2 border-red-300 text-center">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-6">
                🌍
              </div>
              <h3 className="text-xl font-bold mb-4">Développement</h3>
              <ul className="text-left text-gray-700 space-y-2">
                <li>• Résilience communautaires</li>
                <li>• Eau-Hygiène-Assainissement</li>
                <li>• Sécurité alimentaire</li>
                <li>• Moyens d'existence</li>
                <li>• Inclusion sociale</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Les 7 Principes Fondamentaux */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-12">Les 7 Principes Fondamentaux</h2>
          <p className="text-center text-gray-600 mb-12">Nos valeurs universelles qui guident toutes nos actions</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: 1, title: "Humanité", desc: "Prévenir et alléger les souffrances, respecter la vie et assurer le respect de la personne humaine." },
              { num: 2, title: "Impartialité", desc: "Ne fait aucune distinction de nationalité, race, religion, classe sociale ou opinions politiques." },
              { num: 3, title: "Neutralité", desc: "S'abstenir de prendre part aux hostilités et aux controverses politiques, raciales ou religieuses." },
              { num: 4, title: "Indépendance", desc: "Auxiliaire des pouvoirs publics, les sociétés nationales doivent conserver une autonomie." },
              { num: 5, title: "Volontariat", desc: "Mouvement de secours volontaire qui ne cherche aucun avantage financier de ses actions." },
              { num: 6, title: "Unité", desc: "Il ne peut y avoir une seule société dans un même pays, ouverte à tous et couvrant le territoire." },
              { num: 7, title: "Universalité", desc: "Mouvement universel au sein duquel toutes les sociétés ont des droits égaux et le devoir de s'entraider." }
            ].map((principe) => (
              <Card key={principe.num} className="text-center border-2 border-red-300">
                <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {principe.num}
                </div>
                <h3 className="text-xl font-bold mb-3">{principe.title}</h3>
                <p className="text-gray-600 text-sm">{principe.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Chiffres Clés */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Nos Chiffres Clés</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">10 000+</p>
              <p className="text-xl">Volontaires actifs</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">60 ans</p>
              <p className="text-xl">D'expérience</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">10 régions</p>
              <p className="text-xl">Couverture nationale</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold mb-2">100 000+</p>
              <p className="text-xl">Bénéficiaires/an</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Partenaires */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-12">Nos Partenaires</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-24 h-24 rounded-full bg-white shadow-lg border-4 border-red-500 flex items-center justify-center">
                <img src="/images/logo.png" alt="Croix-Rouge" className="h-20 w-20 object-contain grayscale hover:grayscale-0 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ScrollToTop />
      <Chatbot />
    </PublicLayout>
  );
};

export default APropos;

