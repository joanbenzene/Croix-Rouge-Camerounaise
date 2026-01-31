# Images utilisées dans l'application Croix-Rouge Cameroun

## Logo
✅ **Logo principal** : `/images/logo.png`
- Source : Wikipedia (Logo officiel Croix-Rouge)
- Taille : 800x800px
- Format : PNG avec fond transparent
- Utilisation : Header + sections partenaires

---

## HomePage

### Hero Section
1. **aide1.jpg** → `https://images.unsplash.com/photo-1488521787991-ed7bbaae773c`
   - Description : Volontaires Croix-Rouge en action
   
2. **aide2.jpg** → `https://images.unsplash.com/photo-1593113598332-cd288d649433`
   - Description : Aide humanitaire communautaire

### Services Principaux
3. **premiers-secours.jpg** → `https://images.unsplash.com/photo-1576091160550-2173dba999ef`
   - Description : Formation premiers secours / équipement médical

4. **urgences.jpg** → `https://images.unsplash.com/photo-1587745416684-47953f16f02f`
   - Description : Intervention d'urgence / ambulance

5. **teleassistance.jpg** → `https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d`
   - Description : Centre d'appel / opérateur téléphone

### Section À Propos
6. **apropos.jpg** → `https://images.unsplash.com/photo-1559027615-cd4628902d4a`
   - Description : Équipe humanitaire / volontaires

---

## Page Services

1. **sante-secourisme.jpg** → `https://images.unsplash.com/photo-1576091160550-2173dba999ef`
   - Description : Soins médicaux / secourisme

2. **urgences.jpg** → `https://images.unsplash.com/photo-1587745416684-47953f16f02f`
   - Description : Gestion catastrophes

---

## Page Blog

### Article à la Une
1. **article-une.jpg** → `https://images.unsplash.com/photo-1587745416684-47953f16f02f`
   - Description : Intervention inondations

### Articles Récents
2. **don-sang.jpg** → `https://images.unsplash.com/photo-1615461066841-6116e61058f4`
   - Description : Don de sang / campagne

3. **formation-psc1.jpg** → `https://images.unsplash.com/photo-1576091160550-2173dba999ef`
   - Description : Formation secourisme

4. **journee-mondiale.jpg** → `https://images.unsplash.com/photo-1559027615-cd4628902d4a`
   - Description : Événement Croix-Rouge

5. **temoignage.jpg** → `https://images.unsplash.com/photo-1593113598332-cd288d649433`
   - Description : Témoignage bénévole

6. **kits-scolaires.jpg** → `https://images.unsplash.com/photo-1503676260728-1c00da094a0b`
   - Description : Distribution kits scolaires / enfants

7. **paludisme.jpg** → `https://images.unsplash.com/photo-1584362917165-526a968579e8`
   - Description : Campagne santé / vaccination

---

## Page À Propos

1. **equipe-crc.jpg** → `https://images.unsplash.com/photo-1559027615-cd4628902d4a`
   - Description : Équipe officielle Croix-Rouge

---

## Page Formations

**Note** : Aucune image de card nécessaire - design basé sur icônes et badges

---

## Avantages des URLs Unsplash

✅ **Images professionnelles** haute qualité
✅ **Gratuites** pour usage commercial
✅ **CDN rapide** - chargement optimisé
✅ **Responsive** - paramètres w/h/fit personnalisables
✅ **Pas de stockage** - économie d'espace serveur

## Remplacement par images réelles

Si vous souhaitez remplacer par vos propres images :
1. Placez les images dans `/frontend/public/images/`
2. Recherchez les URLs Unsplash dans les fichiers
3. Remplacez par `/images/nom-fichier.jpg`

Exemple :
```tsx
// Avant
src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"

// Après
src="/images/premiers-secours.jpg"
```
