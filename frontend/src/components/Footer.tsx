import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { RESEAUX_SOCIAUX, CONTACT, NAVIGATION_PUBLIQUE } from '../utils/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const iconMap: Record<string, any> = {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/images/logo.png" 
                alt="Croix-Rouge Camerounaise" 
                className="h-10 w-10 object-contain"
              />
              <div>
                <h3 className="font-bold text-lg">Croix Rouge</h3>
                <p className="text-xs text-gray-400">Camerounaise</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La Croix Rouge Camerounaise œuvre pour l'humanité, offrant assistance et secours aux populations vulnérables à travers tout le territoire national.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              {NAVIGATION_PUBLIQUE.map((item: any) => (
                <li key={item.href}>
                  <Link 
                    to={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">{CONTACT.adresse}</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <a href={`tel:${CONTACT.telephone}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {CONTACT.telephone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT.email}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Restez informé de nos actions et événements.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-l-lg border border-gray-700 focus:outline-none focus:border-red-600 text-sm"
              />
              <button 
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-r-lg transition-colors"
                aria-label="S'abonner à la newsletter"
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Réseaux sociaux et copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Croix Rouge Camerounaise. Tous droits réservés.
          </p>
          <div className="flex space-x-4">
            {RESEAUX_SOCIAUX.map((social: any) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
                  aria-label={social.name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
