import { useState } from 'react';
import { Plus, Search, Upload, Grid, List, Edit, Eye, FolderOpen, Camera } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Modal from '../../components/Modal';
import { useLogging } from '../../utils/loggingService';

// Types pour les images
interface PageImage {
  id: string;
  nom: string;
  chemin: string;
  categorie: string;
  page: string;
  alt: string;
  taille: number;
  dateUpload: string;
  utilisee: boolean;
}

interface GalleryImage {
  id: string;
  src: string;
  title: string;
  description: string;
  date: string;
  location: string;
  categorie: string;
  dateUpload: string;
}

// Données mock pour les images des pages
const mockPageImages: PageImage[] = [
  {
    id: '1',
    nom: 'Image principale homepage',
    chemin: '/images/premiereimagehomepage.png',
    categorie: 'Hero',
    page: 'HomePage',
    alt: 'Actions humanitaires Croix-Rouge Camerounaise',
    taille: 512000,
    dateUpload: '2025-01-15',
    utilisee: true
  },
  {
    id: '2',
    nom: 'Image avec enfants',
    chemin: '/images/imageaveclesenfants.png',
    categorie: 'Hero',
    page: 'HomePage',
    alt: 'Enfants bénéficiant des programmes Croix-Rouge',
    taille: 387000,
    dateUpload: '2025-01-20',
    utilisee: true
  },
  {
    id: '3',
    nom: 'Premiers secours',
    chemin: '/images/CRC3 1.png',
    categorie: 'Services',
    page: 'HomePage',
    alt: 'Formation et intervention en premiers secours',
    taille: 298000,
    dateUpload: '2025-01-25',
    utilisee: true
  },
  {
    id: '4',
    nom: 'Urgences médicales',
    chemin: '/images/CRC5 1.png',
    categorie: 'Services',
    page: 'HomePage',
    alt: 'Équipe d\'urgence Croix-Rouge en intervention',
    taille: 245000,
    dateUpload: '2025-01-30',
    utilisee: true
  },
  {
    id: '5',
    nom: 'Téléassistance',
    chemin: '/images/CRC9 1.png',
    categorie: 'Services',
    page: 'HomePage',
    alt: 'Centre d\'appel et téléassistance Croix-Rouge',
    taille: 312000,
    dateUpload: '2025-02-01',
    utilisee: true
  },
  {
    id: '6',
    nom: 'Équipe Croix-Rouge',
    chemin: '/images/equipecroixrouge.png',
    categorie: 'Équipe',
    page: 'HomePage, BlogDetail',
    alt: 'Équipe bénévole Croix-Rouge Camerounaise',
    taille: 456000,
    dateUpload: '2025-02-05',
    utilisee: true
  },
  {
    id: '7',
    nom: 'Présidente CRC',
    chemin: '/images/presidenteCRC 1 (1).png',
    categorie: 'Portraits',
    page: 'APropos',
    alt: 'Présidente de la Croix-Rouge Camerounaise',
    taille: 387000,
    dateUpload: '2025-02-10',
    utilisee: true
  },
  {
    id: '8',
    nom: 'Intervention d\'urgence',
    chemin: '/images/CRC4 1.png',
    categorie: 'Actions',
    page: 'Services',
    alt: 'Intervention rapide lors d\'accidents',
    taille: 298000,
    dateUpload: '2025-02-15',
    utilisee: true
  },
  {
    id: '9',
    nom: 'Aide humanitaire',
    chemin: '/images/CRC10 1.png',
    categorie: 'Actions',
    page: 'Services',
    alt: 'Distribution d\'aide humanitaire',
    taille: 345000,
    dateUpload: '2025-02-20',
    utilisee: true
  },
  {
    id: '10',
    nom: 'Article principal blog',
    chemin: '/images/CRC1 1.png',
    categorie: 'Blog',
    page: 'Blog',
    alt: 'Article principal du blog Croix-Rouge',
    taille: 412000,
    dateUpload: '2025-02-25',
    utilisee: true
  }
];

// Données mock pour la galerie d'activités (synchronisées avec HomePage)
const mockGalleryImages: GalleryImage[] = [
  { id: '1', src: '/images/CRC1 1.png', title: 'Distribution de Kits Scolaires', description: 'Distribution de fournitures scolaires aux enfants défavorisés dans la région de Yaoundé.', date: '15 Janvier 2026', location: 'Yaoundé', categorie: 'Éducation', dateUpload: '2026-01-01' },
  { id: '2', src: '/images/CRC3 1.png', title: 'Formation Premiers Secours', description: 'Session de formation en premiers secours pour les bénévoles de la Croix-Rouge.', date: '22 Janvier 2026', location: 'Douala', categorie: 'Formation', dateUpload: '2026-01-02' },
  { id: '3', src: '/images/CRC4 1.png', title: 'Intervention d\'Urgence', description: 'Équipe d\'intervention rapide lors d\'un accident de la route.', date: '10 Janvier 2026', location: 'Bafoussam', categorie: 'Urgence', dateUpload: '2026-01-03' },
  { id: '4', src: '/images/CRC5 1.png', title: 'Campagne de Vaccination', description: 'Campagne de vaccination contre la polio dans les écoles primaires.', date: '5 Janvier 2026', location: 'Garoua', categorie: 'Santé', dateUpload: '2026-01-04' },
  { id: '5', src: '/images/CRC6 1.png', title: 'Aide Alimentaire', description: 'Distribution de nourriture aux familles touchées par les inondations.', date: '28 Décembre 2025', location: 'Bertoua', categorie: 'Urgence', dateUpload: '2026-01-05' },
  { id: '6', src: '/images/CRC9 1.png', title: 'Formation Bénévoles', description: 'Formation continue pour les nouveaux bénévoles de la Croix-Rouge.', date: '18 Janvier 2026', location: 'Yaoundé', categorie: 'Formation', dateUpload: '2026-01-06' },
  { id: '7', src: '/images/CRC10 1.png', title: 'Secours en Montagne', description: 'Opération de secours en zone montagneuse après un glissement de terrain.', date: '12 Janvier 2026', location: 'Bamenda', categorie: 'Urgence', dateUpload: '2026-01-07' },
  { id: '8', src: '/images/CRC13 1.png', title: 'Centre d\'Accueil', description: 'Accueil et soins pour les personnes déplacées.', date: '8 Janvier 2026', location: 'Maroua', categorie: 'Accueil', dateUpload: '2026-01-08' },
];

const Publications = () => {
  const [activeTab, setActiveTab] = useState<'pages' | 'gallery'>('pages');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<PageImage | GalleryImage | null>(null);

  // États pour les tableaux d'images
  const [mockPageImagesState, setMockPageImages] = useState<PageImage[]>(mockPageImages);
  const [mockGalleryImagesState, setMockGalleryImages] = useState<GalleryImage[]>(mockGalleryImages);

  const { logAction } = useLogging();

  // États pour les formulaires
  const [pageImageForm, setPageImageForm] = useState({
    nom: '',
    categorie: '',
    page: '',
    alt: '',
    file: null as File | null
  });

  const [galleryImageForm, setGalleryImageForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    categorie: '',
    file: null as File | null
  });

  // Filtrage des images
  const filteredPageImages = mockPageImagesState.filter(img =>
    img.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    img.categorie.toLowerCase().includes(searchTerm.toLowerCase()) ||
    img.page.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGalleryImages = mockGalleryImagesState.filter(img =>
    img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    img.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    img.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    img.categorie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpload = (type: 'page' | 'gallery') => {
    // Simulation d'upload
    console.log('Upload', type, type === 'page' ? pageImageForm : galleryImageForm);
    setShowUploadModal(false);
    // Reset forms
    if (type === 'page') {
      setPageImageForm({ nom: '', categorie: '', page: '', alt: '', file: null });
    } else {
      setGalleryImageForm({ title: '', description: '', date: '', location: '', categorie: '', file: null });
    }
  };

  const handleEdit = (image: PageImage | GalleryImage) => {
    const entityType = 'chemin' in image ? 'image_page' : 'image_galerie';
    const entityName = 'chemin' in image ? image.nom : image.title;

    logAction(
      `Ouverture modal édition ${'chemin' in image ? 'page' : 'galerie'}`,
      `Consultation du modal d'édition pour l'image "${entityName}"`,
      'view',
      entityType,
      image.id,
      undefined,
      undefined,
      { modal: 'edit', tab: activeTab }
    );

    setSelectedImage(image);
    setShowEditModal(true);
  };

  const handlePreview = (image: PageImage | GalleryImage) => {
    const entityType = 'chemin' in image ? 'image_page' : 'image_galerie';
    const entityName = 'chemin' in image ? image.nom : image.title;

    logAction(
      `Prévisualisation image ${'chemin' in image ? 'page' : 'galerie'}`,
      `Consultation de la prévisualisation pour l'image "${entityName}"`,
      'view',
      entityType,
      image.id,
      undefined,
      undefined,
      { modal: 'preview', tab: activeTab }
    );

    setSelectedImage(image);
    setShowPreviewModal(true);
  };

  const handleSaveEdit = () => {
    if (!selectedImage) return;

    const entityType = activeTab === 'pages' ? 'image_page' : 'image_galerie';
    const entityName = activeTab === 'pages'
      ? (selectedImage as PageImage).nom
      : (selectedImage as GalleryImage).title;

    if (activeTab === 'pages') {
      // Mettre à jour l'image dans le tableau des pages
      setMockPageImages(prev =>
        prev.map(img => img.id === selectedImage.id ? selectedImage as PageImage : img)
      );
    } else {
      // Mettre à jour l'image dans le tableau de la galerie
      setMockGalleryImages(prev =>
        prev.map(img => img.id === selectedImage.id ? selectedImage as GalleryImage : img)
      );
    }

    // Logger la modification
    logAction(
      `Modification d'image ${activeTab === 'pages' ? 'page' : 'galerie'}`,
      `L'image "${entityName}" a été modifiée`,
      'update',
      entityType,
      selectedImage.id,
      undefined,
      selectedImage,
      { tab: activeTab }
    );

    setShowEditModal(false);
    setSelectedImage(null);
  };

  return (
    <DashboardLayout role="admin" userName="Admin Principal">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestionnaire d'Images</h1>
            <p className="text-gray-600">Gérez les images des pages publiques et de la galerie d'activités</p>
          </div>
          <Button variant="primary" onClick={() => setShowUploadModal(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Nouvelle image
          </Button>
        </div>

        {/* Onglets */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('pages')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'pages'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FolderOpen className="w-4 h-4 inline mr-2" />
            Pages Publiques ({filteredPageImages.length})
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'gallery'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Camera className="w-4 h-4 inline mr-2" />
            Galerie d'Activités ({filteredGalleryImages.length})
          </button>
        </div>

        {/* Barre d'outils */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <Input
                type="text"
                placeholder={`Rechercher dans ${activeTab === 'pages' ? 'les images de pages' : 'la galerie'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5" />}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Vue:</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
                  aria-label="Vue en grille"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
                  aria-label="Vue en liste"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Contenu des onglets */}
        {activeTab === 'pages' ? (
          <PageImagesTab
            images={filteredPageImages}
            viewMode={viewMode}
            onPreview={handlePreview}
            onEdit={handleEdit}
          />
        ) : (
          <GalleryImagesTab
            images={filteredGalleryImages}
            viewMode={viewMode}
            onPreview={handlePreview}
            onEdit={handleEdit}
          />
        )}

        {/* Modal d'upload */}
        <Modal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          title={`Ajouter une image ${activeTab === 'pages' ? 'de page' : "à la galerie"}`}
        >
          {activeTab === 'pages' ? (
            <PageImageForm
              form={pageImageForm}
              setForm={setPageImageForm}
              onSubmit={() => handleUpload('page')}
            />
          ) : (
            <GalleryImageForm
              form={galleryImageForm}
              setForm={setGalleryImageForm}
              onSubmit={() => handleUpload('gallery')}
            />
          )}
        </Modal>

        {/* Modal d'édition */}
        <Modal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Modifier l'image"
        >
          {selectedImage && (
            <div className="space-y-4">
              {/* Aperçu de l'image */}
              <div className="flex justify-center">
                <div className="relative w-32 h-32 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={(selectedImage as PageImage).chemin || (selectedImage as GalleryImage).src}
                    alt={(selectedImage as PageImage).alt || (selectedImage as GalleryImage).title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.jpg';
                    }}
                  />
                </div>
              </div>

              {/* Formulaire selon le type d'image */}
              {activeTab === 'pages' ? (
                <div className="space-y-4">
                  {/* Champ pour changer l'image */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Changer l'image (sélectionnez une ou plusieurs images)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      aria-label="Sélectionner une ou plusieurs images"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files && files.length > 0) {
                          // Si une seule image est sélectionnée, l'utiliser directement
                          if (files.length === 1) {
                            const file = files[0];
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const updatedImage = {
                                ...selectedImage as PageImage,
                                chemin: event.target?.result as string,
                                taille: file.size
                              };
                              setSelectedImage(updatedImage);
                            };
                            reader.readAsDataURL(file);
                          } else {
                            // Si plusieurs images sont sélectionnées, permettre à l'utilisateur de choisir laquelle utiliser
                            // Pour l'instant, on utilise la première
                            const file = files[0];
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const updatedImage = {
                                ...selectedImage as PageImage,
                                chemin: event.target?.result as string,
                                taille: file.size
                              };
                              setSelectedImage(updatedImage);
                            };
                            reader.readAsDataURL(file);
                          }
                        }
                      }}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Vous pouvez sélectionner plusieurs images. La première sera utilisée par défaut.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Nom de l'image"
                      value={(selectedImage as PageImage).nom}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as PageImage, nom: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                    <Input
                      label="Catégorie"
                      value={(selectedImage as PageImage).categorie}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as PageImage, categorie: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Page d'utilisation"
                      value={(selectedImage as PageImage).page}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as PageImage, page: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                    <Input
                      label="Texte alternatif (alt)"
                      value={(selectedImage as PageImage).alt}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as PageImage, alt: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="utilisee"
                      checked={(selectedImage as PageImage).utilisee}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as PageImage, utilisee: e.target.checked };
                        setSelectedImage(updatedImage);
                      }}
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <label htmlFor="utilisee" className="text-sm text-gray-700">
                      Image actuellement utilisée
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Champ pour changer l'image */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Changer l'image (sélectionnez une ou plusieurs images)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      aria-label="Sélectionner une ou plusieurs images"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files && files.length > 0) {
                          // Si une seule image est sélectionnée, l'utiliser directement
                          if (files.length === 1) {
                            const file = files[0];
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const updatedImage = {
                                ...selectedImage as GalleryImage,
                                src: event.target?.result as string
                              };
                              setSelectedImage(updatedImage);
                            };
                            reader.readAsDataURL(file);
                          } else {
                            // Si plusieurs images sont sélectionnées, permettre à l'utilisateur de choisir laquelle utiliser
                            // Pour l'instant, on utilise la première
                            const file = files[0];
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const updatedImage = {
                                ...selectedImage as GalleryImage,
                                src: event.target?.result as string
                              };
                              setSelectedImage(updatedImage);
                            };
                            reader.readAsDataURL(file);
                          }
                        }
                      }}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Vous pouvez sélectionner plusieurs images. La première sera utilisée par défaut.
                    </p>
                  </div>

                  <Input
                    label="Titre de l'image"
                    value={(selectedImage as GalleryImage).title}
                    onChange={(e) => {
                      const updatedImage = { ...selectedImage as GalleryImage, title: e.target.value };
                      setSelectedImage(updatedImage);
                    }}
                  />
                  <Input
                    label="Description"
                    value={(selectedImage as GalleryImage).description}
                    onChange={(e) => {
                      const updatedImage = { ...selectedImage as GalleryImage, description: e.target.value };
                      setSelectedImage(updatedImage);
                    }}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Lieu"
                      value={(selectedImage as GalleryImage).location}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as GalleryImage, location: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                    <Input
                      label="Catégorie"
                      value={(selectedImage as GalleryImage).categorie}
                      onChange={(e) => {
                        const updatedImage = { ...selectedImage as GalleryImage, categorie: e.target.value };
                        setSelectedImage(updatedImage);
                      }}
                    />
                  </div>
                  <Input
                    label="Date"
                    type="date"
                    value={(selectedImage as GalleryImage).date}
                    onChange={(e) => {
                      const updatedImage = { ...selectedImage as GalleryImage, date: e.target.value };
                      setSelectedImage(updatedImage);
                    }}
                  />
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                  Annuler
                </Button>
                <Button variant="primary" onClick={handleSaveEdit}>
                  Sauvegarder
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Modal de prévisualisation d'image */}
        <Modal
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          title="Prévisualisation de l'image"
          size="lg"
        >
          {selectedImage && (
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="relative max-w-full max-h-96 overflow-hidden rounded-lg">
                  <img
                    src={(selectedImage as PageImage).chemin || (selectedImage as GalleryImage).src}
                    alt={(selectedImage as PageImage).alt || (selectedImage as GalleryImage).title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder.jpg';
                    }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">
                  {(selectedImage as PageImage).nom || (selectedImage as GalleryImage).title}
                </h3>
                {(selectedImage as GalleryImage).description && (
                  <p className="text-gray-600">{(selectedImage as GalleryImage).description}</p>
                )}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Catégorie:</span> {selectedImage.categorie}
                  </div>
                  {(selectedImage as PageImage).page && (
                    <div>
                      <span className="font-medium">Page:</span> {(selectedImage as PageImage).page}
                    </div>
                  )}
                  {(selectedImage as GalleryImage).location && (
                    <div>
                      <span className="font-medium">Lieu:</span> {(selectedImage as GalleryImage).location}
                    </div>
                  )}
                  {(selectedImage as GalleryImage).date && (
                    <div>
                      <span className="font-medium">Date:</span> {(selectedImage as GalleryImage).date}
                    </div>
                  )}
                  <div>
                    <span className="font-medium">Taille:</span> {(selectedImage as PageImage).taille ? `${((selectedImage as PageImage).taille / 1024).toFixed(1)} KB` : 'N/A'}
                  </div>
                  <div>
                    <span className="font-medium">Utilisée:</span>
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      (selectedImage as PageImage).utilisee ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {(selectedImage as PageImage).utilisee ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
};

// Composant pour l'onglet Images de Pages
const PageImagesTab = ({
  images,
  viewMode,
  onPreview,
  onEdit
}: {
  images: PageImage[];
  viewMode: 'grid' | 'list';
  onPreview: (image: PageImage) => void;
  onEdit: (image: PageImage) => void;
}) => {
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image) => (
          <Card key={image.id} hover className="overflow-hidden">
            <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center relative group">
              <img
                src={image.chemin}
                alt={image.alt}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.jpg';
                }}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => onPreview(image)}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  aria-label="Voir l'image de page en détail"
                >
                  <Eye className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => onEdit(image)}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  aria-label="Modifier l'image de page"
                >
                  <Edit className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm truncate">{image.nom}</h3>
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span className={`px-2 py-1 rounded-full ${
                  image.utilisee ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {image.utilisee ? 'Utilisée' : 'Non utilisée'}
                </span>
                <span>{image.categorie}</span>
              </div>
              <p className="text-xs text-gray-500">Pages: {image.page}</p>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {images.map((image) => (
        <Card key={image.id} className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <img
                src={image.chemin}
                alt={image.alt}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.jpg';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{image.nom}</h3>
              <p className="text-sm text-gray-600 truncate">Pages: {image.page}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  image.utilisee ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {image.utilisee ? 'Utilisée' : 'Non utilisée'}
                </span>
                <span className="text-xs text-gray-500">{image.categorie}</span>
                <span className="text-xs text-gray-500">{(image.taille / 1024).toFixed(1)} KB</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => onPreview(image)}>
                <Eye className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onEdit(image)}>
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

// Composant pour l'onglet Galerie d'Activités
const GalleryImagesTab = ({
  images,
  viewMode,
  onPreview,
  onEdit
}: {
  images: GalleryImage[];
  viewMode: 'grid' | 'list';
  onPreview: (image: GalleryImage) => void;
  onEdit: (image: GalleryImage) => void;
}) => {
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {images.map((image) => (
          <Card key={image.id} hover className="overflow-hidden">
            <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center relative group">
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.jpg';
                }}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => onPreview(image)}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  aria-label="Voir l'image de galerie en détail"
                >
                  <Eye className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => onEdit(image)}
                  className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  aria-label="Modifier l'image de galerie"
                >
                  <Edit className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm line-clamp-2">{image.title}</h3>
              <p className="text-xs text-gray-600 line-clamp-2">{image.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{image.location}</span>
                <span>{image.categorie}</span>
              </div>
              <p className="text-xs text-gray-400">{image.date}</p>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {images.map((image) => (
        <Card key={image.id} className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.jpg';
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{image.title}</h3>
              <p className="text-sm text-gray-600 truncate">{image.description}</p>
              <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                <span>📍 {image.location}</span>
                <span>📅 {image.date}</span>
                <span>🏷️ {image.categorie}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => onPreview(image)}>
                <Eye className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onEdit(image)}>
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

// Composant formulaire pour les images de pages
const PageImageForm = ({
  form,
  setForm,
  onSubmit
}: {
  form: any;
  setForm: (form: any) => void;
  onSubmit: () => void;
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Image
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Cliquez pour sélectionner une image</p>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })}
            aria-label="Sélectionner une image de page à uploader"
          />
        </div>
        {form.file && (
          <p className="text-sm text-gray-600 mt-2">Fichier sélectionné: {form.file.name}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nom de l'image
          </label>
          <Input
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            placeholder="Ex: Logo principal"
          />
        </div>
        <div>
          <label id="page-category-label" className="block text-sm font-medium text-gray-700 mb-2">
            Catégorie
          </label>
          <select
            value={form.categorie}
            onChange={(e) => setForm({ ...form, categorie: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-labelledby="page-category-label"
          >
            <option value="">Sélectionner une catégorie</option>
            <option value="Logo">Logo</option>
            <option value="Hero">Hero</option>
            <option value="Équipe">Équipe</option>
            <option value="Portraits">Portraits</option>
            <option value="Actions">Actions</option>
            <option value="Autres">Autres</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Pages d'utilisation
        </label>
        <Input
          value={form.page}
          onChange={(e) => setForm({ ...form, page: e.target.value })}
          placeholder="Ex: HomePage, APropos"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Texte alternatif (alt)
        </label>
        <Input
          value={form.alt}
          onChange={(e) => setForm({ ...form, alt: e.target.value })}
          placeholder="Description pour l'accessibilité"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="secondary" onClick={() => setForm({ nom: '', categorie: '', page: '', alt: '', file: null })}>
          Annuler
        </Button>
        <Button variant="primary" onClick={onSubmit}>
          <Upload className="w-4 h-4 mr-2" />
          Uploader
        </Button>
      </div>
    </div>
  );
};

// Composant formulaire pour les images de galerie
const GalleryImageForm = ({
  form,
  setForm,
  onSubmit
}: {
  form: any;
  setForm: (form: any) => void;
  onSubmit: () => void;
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Image
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Cliquez pour sélectionner une image</p>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })}
            aria-label="Sélectionner une image de galerie à uploader"
          />
        </div>
        {form.file && (
          <p className="text-sm text-gray-600 mt-2">Fichier sélectionné: {form.file.name}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Titre de l'activité
        </label>
        <Input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Ex: Distribution de Kits Scolaires"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          placeholder="Description détaillée de l'activité..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <Input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Lieu
          </label>
          <Input
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Ex: Yaoundé"
          />
        </div>
      </div>

      <div>
        <label id="gallery-category-label" className="block text-sm font-medium text-gray-700 mb-2">
          Catégorie
        </label>
        <select
          value={form.categorie}
          onChange={(e) => setForm({ ...form, categorie: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-labelledby="gallery-category-label"
        >
          <option value="">Sélectionner une catégorie</option>
          <option value="Éducation">Éducation</option>
          <option value="Santé">Santé</option>
          <option value="Urgence">Urgence</option>
          <option value="Formation">Formation</option>
          <option value="Accueil">Accueil</option>
          <option value="Environnement">Environnement</option>
          <option value="Autres">Autres</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="secondary" onClick={() => setForm({ title: '', description: '', date: '', location: '', categorie: '', file: null })}>
          Annuler
        </Button>
        <Button variant="primary" onClick={onSubmit}>
          <Upload className="w-4 h-4 mr-2" />
          Ajouter à la galerie
        </Button>
      </div>
    </div>
  );
};

export default Publications;
