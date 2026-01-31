import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

// Base de connaissances complète de la Croix-Rouge Camerounaise
const knowledgeBase: Record<string, { response: string; suggestions?: string[] }> = {
  // Formations
  'formation': {
    response: "🎓 **Nos Formations**\n\nLa Croix-Rouge Camerounaise propose plusieurs types de formations :\n\n• **PSC1** (Prévention et Secours Civiques)\n• **Secourisme en entreprise**\n• **Formation continue des secouristes**\n• **Gestes qui sauvent**\n• **Premiers secours pédiatriques**\n\nQue souhaitez-vous savoir ?",
    suggestions: ["Tarifs des formations", "Calendrier 2026", "Inscription en ligne"]
  },
  'tarif': {
    response: "💰 **Tarifs des Formations**\n\n• **PSC1** : Gratuit pour les bénévoles\n• **Entreprises** : 15 000 - 25 000 FCFA/personne\n• **Formation continue** : 10 000 FCFA\n• **Gestes qui sauvent** : 5 000 FCFA\n\n🎁 Réductions pour groupes de 10+ personnes\n💳 Paiement mobile money accepté",
    suggestions: ["M'inscrire à une formation", "Voir les lieux", "Formation entreprise"]
  },
  'calendrier': {
    response: "📅 **Calendrier 2026**\n\n**Yaoundé** :\n• PSC1 : Tous les samedis\n• Entreprises : Sur demande\n\n**Douala** :\n• PSC1 : 1er et 3ème samedi\n• Formations avancées : Mensuel\n\n**Autres villes** : Nous contacter\n\n📞 Appelez pour réserver votre place !",
    suggestions: ["Voir les tarifs", "Localisation des centres", "Contact"]
  },
  
  // Dons
  'don': {
    response: "❤️ **Faire un Don**\n\nChaque contribution sauve des vies !\n\n**Moyens de don** :\n• 💳 Carte bancaire en ligne\n• 📱 Mobile Money (Orange, MTN)\n• 🏦 Virement bancaire\n• 🤝 Don en nature\n\n**Campagnes actives** :\n• Urgence médicale : 50M FCFA (75% atteint)\n• Kits scolaires : 20M FCFA (40% atteint)\n\nVotre don est déductible fiscalement à 60%",
    suggestions: ["Faire un don maintenant", "Devenir partenaire", "Don en nature"]
  },
  
  // Bénévolat
  'benevolat': {
    response: "🙋 **Devenir Bénévole**\n\nRejoignez nos 2000+ bénévoles !\n\n**Conditions** :\n✓ Avoir 16+ ans\n✓ Disponibilité minimum 4h/mois\n✓ Formation initiale obligatoire\n\n**Missions** :\n• Secours d'urgence\n• Actions sociales\n• Sensibilisation\n• Collecte de dons\n\n**Avantages** :\n🎓 Formations gratuites\n🏅 Certification reconnue\n🤝 Réseau solidaire",
    suggestions: ["Candidater maintenant", "Témoignages bénévoles", "Formations bénévoles"]
  },
  
  // Urgences
  'urgence': {
    response: "🚨 **Numéros d'Urgence**\n\n**Croix-Rouge** :\n📞 **1515** (gratuit 24/7)\n📱 +237 222 23 10 92\n\n**Autres urgences** :\n🚑 SAMU : 119\n🚒 Pompiers : 118\n👮 Police : 117\n\n**Que faire en cas d'urgence ?**\n1. Protéger la zone\n2. Appeler les secours\n3. Ne pas déplacer la victime\n4. Rassurer et surveiller",
    suggestions: ["Premiers gestes qui sauvent", "Localiser un centre", "Signaler une urgence"]
  },
  
  // Centres et localisations
  'localisation': {
    response: "📍 **Nos Centres**\n\n**Yaoundé** (Siège national)\n📍 Quartier Bastos\n☎️ +237 222 23 10 92\n⏰ Lun-Ven: 8h-17h, Sam: 8h-13h\n\n**Douala** (Centre régional)\n📍 Akwa, Rue Joffre\n☎️ +237 233 42 56 78\n\n**Bafoussam** | **Garoua** | **Bertoua**\n📞 Nous contacter pour les horaires\n\nVous pouvez aussi nous trouver lors de nos maraudes !",
    suggestions: ["Voir la carte", "Prendre RDV", "Heures d'ouverture"]
  },
  
  // Contact
  'contact': {
    response: "📧 **Nous Contacter**\n\n**Email** : contact@croixrouge-cm.org\n**Téléphone** : +237 222 23 10 92\n**WhatsApp** : +237 6 99 99 99 99\n\n**Réseaux sociaux** :\n📘 Facebook : @CroixRougeCameroun\n📷 Instagram : @crc_officiel\n🐦 Twitter : @CRC_Cameroun\n\n**Siège** :\nQuartier Bastos, Yaoundé\nBP 631 Yaoundé, Cameroun\n\nRéponse sous 24h maximum !",
    suggestions: ["Envoyer un email", "Localisation", "Prendre RDV"]
  },
  
  // Histoire et mission
  'histoire': {
    response: "📜 **Notre Histoire**\n\n**Depuis 1960** au service de l'humanité\n\nLa Croix-Rouge Camerounaise est une société nationale membre du Mouvement International de la Croix-Rouge.\n\n**Nos valeurs** :\n❤️ Humanité\n⚖️ Impartialité\n🔄 Neutralité\n🌍 Universalité\n\n**60+ ans d'action**\n**500K+ vies touchées**\n**2000+ bénévoles actifs**\n**10 régions couvertes**",
    suggestions: ["Nos missions", "Nos réalisations", "Gouvernance"]
  },
  
  'mission': {
    response: "🎯 **Nos Missions**\n\n**1. Secours d'urgence**\n• Catastrophes naturelles\n• Accidents de la route\n• Urgences médicales\n\n**2. Santé communautaire**\n• Prévention maladies\n• Sensibilisation VIH/SIDA\n• Campagnes vaccination\n\n**3. Action sociale**\n• Aide alimentaire\n• Soutien personnes vulnérables\n• Réinsertion sociale\n\n**4. Formation**\n• Premiers secours\n• Hygiène et santé\n• Leadership jeunes",
    suggestions: ["Nos réalisations 2025", "Projets en cours", "Partenaires"]
  },
  
  // Événements
  'evenement': {
    response: "🎉 **Événements à venir**\n\n**Février 2026** :\n• 14/02 : Journée du don de sang - Yaoundé\n• 22/02 : Marathon solidaire - Douala\n\n**Mars 2026** :\n• 08/03 : Campagne santé femmes\n• 22/03 : Journée mondiale de l'eau\n\n**Mai 2026** :\n• 08/05 : Journée Croix-Rouge\n• 15/05 : Gala de charité annuel\n\n📧 Inscrivez-vous à notre newsletter !",
    suggestions: ["S'inscrire à un événement", "Calendrier complet", "Organiser un événement"]
  },
  
  // Partenariat
  'partenaire': {
    response: "🤝 **Devenir Partenaire**\n\n**Pourquoi nous rejoindre ?**\n✓ Impact social visible\n✓ Visibilité médias\n✓ Engagement RSE\n✓ Avantages fiscaux\n\n**Types de partenariats** :\n• Financier (dons réguliers)\n• Matériel (équipements)\n• Compétences (bénévolat)\n• Événementiel\n\n**Partenaires actuels** :\nTotal Energies, MTN, UNICEF, PAM\n\nContactez notre service partenariats !",
    suggestions: ["Dossier partenariat", "Témoignages", "Contact partenariats"]
  }
};

// Fonction pour trouver la meilleure correspondance
const findBestMatch = (userInput: string): string | null => {
  const input = userInput.toLowerCase();
  const keywords: Record<string, string[]> = {
    'formation': ['formation', 'cours', 'apprendre', 'psc1', 'secourisme', 'certificat'],
    'tarif': ['tarif', 'prix', 'coût', 'combien', 'payer', 'gratuit'],
    'calendrier': ['calendrier', 'date', 'quand', 'horaire', 'planning', 'programme'],
    'don': ['don', 'donner', 'contribuer', 'soutenir', 'aide financière'],
    'benevolat': ['bénévol', 'volontaire', 'engager', 'rejoindre', 'candidat'],
    'urgence': ['urgence', 'secours', 'aide', 'accident', 'numéro', '1515'],
    'localisation': ['où', 'adresse', 'localisation', 'centre', 'siège', 'lieu'],
    'contact': ['contact', 'email', 'téléphone', 'appeler', 'joindre'],
    'histoire': ['histoire', 'créat', 'origine', 'depuis', 'qui êtes'],
    'mission': ['mission', 'objectif', 'action', 'que faites', 'activité'],
    'evenement': ['événement', 'manifestation', 'activité', 'prochain'],
    'partenaire': ['partenaire', 'collaboration', 'entreprise', 'sponsor']
  };

  for (const [key, terms] of Object.entries(keywords)) {
    if (terms.some(term => input.includes(term))) {
      return key;
    }
  }
  return null;
};

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "👋 **Bonjour et bienvenue !**\n\nJe suis l'assistant virtuel de la **Croix-Rouge Camerounaise**.\n\nComment puis-je vous aider aujourd'hui ?",
      sender: 'bot',
      timestamp: new Date(),
      suggestions: ["🎓 Formations", "❤️ Faire un don", "🙋 Devenir bénévole", "📍 Nous trouver"]
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (messageText === '') return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Find best response
    setTimeout(() => {
      const matchKey = findBestMatch(messageText);
      let botResponse: Message;

      if (matchKey && knowledgeBase[matchKey]) {
        const { response, suggestions } = knowledgeBase[matchKey];
        botResponse = {
          id: messages.length + 2,
          text: response,
          sender: 'bot',
          timestamp: new Date(),
          suggestions,
        };
      } else {
        botResponse = {
          id: messages.length + 2,
          text: "Je ne suis pas sûr de comprendre votre question. 🤔\n\nVoici ce que je peux vous aider à faire :",
          sender: 'bot',
          timestamp: new Date(),
          suggestions: ["🎓 Formations et tarifs", "❤️ Faire un don", "🙋 Devenir bénévole", "📞 Nous contacter"]
        };
      }

      setIsTyping(false);
      setMessages(prev => [...prev, botResponse]);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-red-600 to-red-700 text-white p-5 rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            aria-label="Ouvrir le chat"
          >
            <MessageCircle className="w-8 h-8" />
            <motion.span 
              className="absolute -top-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chatbot Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 right-0 left-0 md:bottom-6 md:right-6 md:left-auto z-50 w-full md:w-[420px] h-[100vh] md:h-[650px] bg-white md:rounded-3xl shadow-2xl flex flex-col overflow-hidden border-0 md:border-2 md:border-gray-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 p-5 flex items-center justify-between text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="flex items-center gap-3 relative z-10">
                <motion.div 
                  className="bg-white rounded-full p-2 shadow-lg"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                >
                  <Bot className="w-8 h-8 text-red-600" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    Assistant CRC
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </h3>
                  <div className="flex items-center gap-2">
                    <motion.div 
                      className="w-2 h-2 bg-green-400 rounded-full"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    ></motion.div>
                    <p className="text-xs text-red-100">En ligne • Réponse instantanée</p>
                  </div>
                </div>
              </div>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 rounded-full p-2 transition-colors relative z-10"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Fermer le chat"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-md flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  )}
                  <div className="flex flex-col gap-2 max-w-[75%]">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`rounded-2xl px-4 py-3 shadow-md ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-br from-red-600 to-red-500 text-white rounded-br-none'
                          : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                      <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-red-100' : 'text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </motion.div>
                    
                    {/* Suggestions */}
                    {message.suggestions && message.suggestions.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap gap-2"
                      >
                        {message.suggestions.map((suggestion, idx) => (
                          <motion.button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-full px-4 py-2 text-xs font-medium transition-all shadow-sm"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {suggestion}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center shadow-md flex-shrink-0">
                      <User className="w-5 h-5 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2 items-start"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-md">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-bl-none px-4 py-3 shadow-md border border-gray-200">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-red-500 rounded-full"
                          animate={{ y: [0, -8, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.1
                          }}
                        ></motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t-2 border-gray-100">
              <div className="flex items-end gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Posez-moi une question..."
                  className="flex-1 border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                />
                <motion.button
                  onClick={() => handleSendMessage()}
                  className="bg-gradient-to-br from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white rounded-2xl p-3 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={inputValue.trim() === '' || isTyping}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Envoyer le message"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Sparkles className="w-3 h-3 text-red-500" />
                <p className="text-xs text-gray-500 text-center">
                  Propulsé par IA • Croix-Rouge Cameroun 2026
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
