// Tous les départements français avec genre dominant simulé
// et données réalistes (mix urbain/rural)

export type Department = {
  code: string        // ex: "75", "01"
  name: string        // ex: "Paris", "Ain"
  region: string      // ex: "Île-de-France"
  genre: string       // genre dominant
  count: number       // nb artistes simulés
  lat: number
  lng: number
}

export const DEPARTMENTS: Department[] = [
  // Île-de-France
  { code: '75', name: 'Paris', region: 'Île-de-France', genre: 'Rap', count: 45, lat: 48.856, lng: 2.352 },
  { code: '77', name: 'Seine-et-Marne', region: 'Île-de-France', genre: 'Rap', count: 8, lat: 48.608, lng: 2.896 },
  { code: '78', name: 'Yvelines', region: 'Île-de-France', genre: 'R&B', count: 7, lat: 48.801, lng: 1.987 },
  { code: '91', name: 'Essonne', region: 'Île-de-France', genre: 'Rap', count: 9, lat: 48.530, lng: 2.200 },
  { code: '92', name: 'Hauts-de-Seine', region: 'Île-de-France', genre: 'R&B', count: 11, lat: 48.828, lng: 2.238 },
  { code: '93', name: 'Seine-Saint-Denis', region: 'Île-de-France', genre: 'Rap', count: 18, lat: 48.906, lng: 2.482 },
  { code: '94', name: 'Val-de-Marne', region: 'Île-de-France', genre: 'Rap', count: 10, lat: 48.777, lng: 2.457 },
  { code: '95', name: "Val-d'Oise", region: 'Île-de-France', genre: 'Électro', count: 6, lat: 49.069, lng: 2.113 },

  // Hauts-de-France
  { code: '59', name: 'Nord', region: 'Hauts-de-France', genre: 'Rap', count: 14, lat: 50.411, lng: 3.082 },
  { code: '62', name: 'Pas-de-Calais', region: 'Hauts-de-France', genre: 'Rock', count: 6, lat: 50.429, lng: 2.532 },
  { code: '02', name: 'Aisne', region: 'Hauts-de-France', genre: 'Folk', count: 3, lat: 49.567, lng: 3.618 },
  { code: '60', name: 'Oise', region: 'Hauts-de-France', genre: 'Rap', count: 5, lat: 49.416, lng: 2.426 },
  { code: '80', name: 'Somme', region: 'Hauts-de-France', genre: 'Folk', count: 4, lat: 49.920, lng: 2.296 },

  // Grand Est
  { code: '67', name: 'Bas-Rhin', region: 'Grand Est', genre: 'Électro', count: 10, lat: 48.573, lng: 7.752 },
  { code: '68', name: 'Haut-Rhin', region: 'Grand Est', genre: 'Électro', count: 6, lat: 47.750, lng: 7.340 },
  { code: '57', name: 'Moselle', region: 'Grand Est', genre: 'Rap', count: 7, lat: 49.119, lng: 6.177 },
  { code: '54', name: 'Meurthe-et-Moselle', region: 'Grand Est', genre: 'Rock', count: 5, lat: 48.692, lng: 6.183 },
  { code: '51', name: 'Marne', region: 'Grand Est', genre: 'Rap', count: 6, lat: 49.045, lng: 4.360 },
  { code: '08', name: 'Ardennes', region: 'Grand Est', genre: 'Rock', count: 3, lat: 49.775, lng: 4.719 },
  { code: '10', name: 'Aube', region: 'Grand Est', genre: 'Folk', count: 3, lat: 48.274, lng: 4.073 },
  { code: '52', name: 'Haute-Marne', region: 'Grand Est', genre: 'Folk', count: 2, lat: 47.852, lng: 5.333 },
  { code: '55', name: 'Meuse', region: 'Grand Est', genre: 'Folk', count: 2, lat: 48.997, lng: 5.159 },
  { code: '88', name: 'Vosges', region: 'Grand Est', genre: 'Rock', count: 3, lat: 48.167, lng: 6.450 },

  // Normandie
  { code: '76', name: 'Seine-Maritime', region: 'Normandie', genre: 'Rock', count: 8, lat: 49.443, lng: 1.099 },
  { code: '14', name: 'Calvados', region: 'Normandie', genre: 'Rock', count: 5, lat: 49.183, lng: -0.370 },
  { code: '27', name: 'Eure', region: 'Normandie', genre: 'Folk', count: 4, lat: 49.022, lng: 1.151 },
  { code: '50', name: 'Manche', region: 'Normandie', genre: 'Folk', count: 4, lat: 49.115, lng: -1.306 },
  { code: '61', name: 'Orne', region: 'Normandie', genre: 'Folk', count: 3, lat: 48.430, lng: 0.090 },

  // Bretagne
  { code: '35', name: 'Ille-et-Vilaine', region: 'Bretagne', genre: 'Rock', count: 9, lat: 48.117, lng: -1.677 },
  { code: '29', name: 'Finistère', region: 'Bretagne', genre: 'Folk', count: 7, lat: 48.232, lng: -4.126 },
  { code: '22', name: "Côtes-d'Armor", region: 'Bretagne', genre: 'Folk', count: 5, lat: 48.512, lng: -2.760 },
  { code: '56', name: 'Morbihan', region: 'Bretagne', genre: 'Rock', count: 6, lat: 47.813, lng: -2.756 },

  // Pays de la Loire
  { code: '44', name: 'Loire-Atlantique', region: 'Pays de la Loire', genre: 'Électro', count: 10, lat: 47.218, lng: -1.553 },
  { code: '49', name: 'Maine-et-Loire', region: 'Pays de la Loire', genre: 'Rock', count: 6, lat: 47.474, lng: -0.555 },
  { code: '53', name: 'Mayenne', region: 'Pays de la Loire', genre: 'Folk', count: 3, lat: 48.303, lng: -0.617 },
  { code: '72', name: 'Sarthe', region: 'Pays de la Loire', genre: 'Rock', count: 4, lat: 47.995, lng: 0.192 },
  { code: '85', name: 'Vendée', region: 'Pays de la Loire', genre: 'Folk', count: 4, lat: 46.670, lng: -1.426 },

  // Centre-Val de Loire
  { code: '37', name: 'Indre-et-Loire', region: 'Centre-Val de Loire', genre: 'Jazz', count: 5, lat: 47.394, lng: 0.690 },
  { code: '45', name: 'Loiret', region: 'Centre-Val de Loire', genre: 'Électro', count: 6, lat: 47.903, lng: 2.090 },
  { code: '28', name: 'Eure-et-Loir', region: 'Centre-Val de Loire', genre: 'Folk', count: 3, lat: 48.446, lng: 1.490 },
  { code: '18', name: 'Cher', region: 'Centre-Val de Loire', genre: 'Folk', count: 3, lat: 47.083, lng: 2.397 },
  { code: '36', name: 'Indre', region: 'Centre-Val de Loire', genre: 'Folk', count: 2, lat: 46.812, lng: 1.695 },
  { code: '41', name: 'Loir-et-Cher', region: 'Centre-Val de Loire', genre: 'Folk', count: 3, lat: 47.589, lng: 1.336 },

  // Bourgogne-Franche-Comté
  { code: '21', name: "Côte-d'Or", region: 'Bourgogne-Franche-Comté', genre: 'Jazz', count: 5, lat: 47.316, lng: 5.015 },
  { code: '71', name: 'Saône-et-Loire', region: 'Bourgogne-Franche-Comté', genre: 'Jazz', count: 4, lat: 46.661, lng: 4.426 },
  { code: '58', name: 'Nièvre', region: 'Bourgogne-Franche-Comté', genre: 'Folk', count: 2, lat: 47.000, lng: 3.659 },
  { code: '89', name: 'Yonne', region: 'Bourgogne-Franche-Comté', genre: 'Jazz', count: 3, lat: 47.863, lng: 3.567 },
  { code: '25', name: 'Doubs', region: 'Bourgogne-Franche-Comté', genre: 'Électro', count: 5, lat: 47.236, lng: 6.021 },
  { code: '39', name: 'Jura', region: 'Bourgogne-Franche-Comté', genre: 'Folk', count: 3, lat: 46.678, lng: 5.558 },
  { code: '70', name: 'Haute-Saône', region: 'Bourgogne-Franche-Comté', genre: 'Folk', count: 2, lat: 47.624, lng: 6.155 },
  { code: '90', name: 'Territoire de Belfort', region: 'Bourgogne-Franche-Comté', genre: 'Rock', count: 3, lat: 47.638, lng: 6.863 },

  // Auvergne-Rhône-Alpes
  { code: '69', name: 'Rhône', region: 'Auvergne-Rhône-Alpes', genre: 'Électro', count: 15, lat: 45.764, lng: 4.834 },
  { code: '38', name: 'Isère', region: 'Auvergne-Rhône-Alpes', genre: 'Électro', count: 8, lat: 45.188, lng: 5.724 },
  { code: '73', name: 'Savoie', region: 'Auvergne-Rhône-Alpes', genre: 'Folk', count: 4, lat: 45.570, lng: 6.550 },
  { code: '74', name: 'Haute-Savoie', region: 'Auvergne-Rhône-Alpes', genre: 'Électro', count: 6, lat: 46.044, lng: 6.402 },
  { code: '01', name: 'Ain', region: 'Auvergne-Rhône-Alpes', genre: 'Jazz', count: 4, lat: 46.072, lng: 5.393 },
  { code: '07', name: 'Ardèche', region: 'Auvergne-Rhône-Alpes', genre: 'Folk', count: 4, lat: 44.760, lng: 4.600 },
  { code: '26', name: 'Drôme', region: 'Auvergne-Rhône-Alpes', genre: 'Folk', count: 4, lat: 44.729, lng: 5.013 },
  { code: '42', name: 'Loire', region: 'Auvergne-Rhône-Alpes', genre: 'Rock', count: 5, lat: 45.437, lng: 4.388 },
  { code: '43', name: 'Haute-Loire', region: 'Auvergne-Rhône-Alpes', genre: 'Folk', count: 3, lat: 45.097, lng: 3.885 },
  { code: '03', name: 'Allier', region: 'Auvergne-Rhône-Alpes', genre: 'Jazz', count: 3, lat: 46.347, lng: 3.419 },
  { code: '15', name: 'Cantal', region: 'Auvergne-Rhône-Alpes', genre: 'Folk', count: 2, lat: 45.044, lng: 2.749 },
  { code: '63', name: 'Puy-de-Dôme', region: 'Auvergne-Rhône-Alpes', genre: 'Rock', count: 6, lat: 45.777, lng: 3.082 },

  // Nouvelle-Aquitaine
  { code: '33', name: 'Gironde', region: 'Nouvelle-Aquitaine', genre: 'Rock', count: 12, lat: 44.837, lng: -0.578 },
  { code: '64', name: 'Pyrénées-Atlantiques', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 5, lat: 43.296, lng: -0.371 },
  { code: '40', name: 'Landes', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 4, lat: 43.893, lng: -0.871 },
  { code: '47', name: 'Lot-et-Garonne', region: 'Nouvelle-Aquitaine', genre: 'Jazz', count: 3, lat: 44.355, lng: 0.620 },
  { code: '24', name: 'Dordogne', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 3, lat: 45.185, lng: 0.720 },
  { code: '87', name: 'Haute-Vienne', region: 'Nouvelle-Aquitaine', genre: 'Rock', count: 4, lat: 45.834, lng: 1.261 },
  { code: '23', name: 'Creuse', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 2, lat: 46.000, lng: 2.000 },
  { code: '19', name: 'Corrèze', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 3, lat: 45.267, lng: 1.771 },
  { code: '16', name: 'Charente', region: 'Nouvelle-Aquitaine', genre: 'Rock', count: 4, lat: 45.648, lng: 0.156 },
  { code: '17', name: 'Charente-Maritime', region: 'Nouvelle-Aquitaine', genre: 'Rock', count: 5, lat: 45.745, lng: -0.632 },
  { code: '79', name: 'Deux-Sèvres', region: 'Nouvelle-Aquitaine', genre: 'Folk', count: 3, lat: 46.323, lng: -0.459 },
  { code: '86', name: 'Vienne', region: 'Nouvelle-Aquitaine', genre: 'Rock', count: 4, lat: 46.580, lng: 0.340 },

  // Occitanie
  { code: '31', name: 'Haute-Garonne', region: 'Occitanie', genre: 'Électro', count: 12, lat: 43.604, lng: 1.444 },
  { code: '34', name: 'Hérault', region: 'Occitanie', genre: 'Électro', count: 9, lat: 43.611, lng: 3.877 },
  { code: '13', name: 'Bouches-du-Rhône', region: "PACA", genre: 'Rap', count: 16, lat: 43.530, lng: 5.447 },
  { code: '30', name: 'Gard', region: 'Occitanie', genre: 'R&B', count: 5, lat: 43.835, lng: 4.360 },
  { code: '11', name: 'Aude', region: 'Occitanie', genre: 'Rock', count: 4, lat: 43.213, lng: 2.353 },
  { code: '66', name: 'Pyrénées-Orientales', region: 'Occitanie', genre: 'Électro', count: 5, lat: 42.699, lng: 2.895 },
  { code: '09', name: 'Ariège', region: 'Occitanie', genre: 'Folk', count: 2, lat: 42.966, lng: 1.607 },
  { code: '12', name: 'Aveyron', region: 'Occitanie', genre: 'Folk', count: 3, lat: 44.350, lng: 2.576 },
  { code: '32', name: 'Gers', region: 'Occitanie', genre: 'Jazz', count: 3, lat: 43.644, lng: 0.585 },
  { code: '46', name: 'Lot', region: 'Occitanie', genre: 'Folk', count: 2, lat: 44.661, lng: 1.441 },
  { code: '48', name: 'Lozère', region: 'Occitanie', genre: 'Folk', count: 2, lat: 44.518, lng: 3.499 },
  { code: '65', name: 'Hautes-Pyrénées', region: 'Occitanie', genre: 'Folk', count: 3, lat: 43.232, lng: 0.078 },
  { code: '81', name: 'Tarn', region: 'Occitanie', genre: 'Rock', count: 4, lat: 43.930, lng: 2.148 },
  { code: '82', name: 'Tarn-et-Garonne', region: 'Occitanie', genre: 'Jazz', count: 3, lat: 44.022, lng: 1.354 },

  // PACA
  { code: '06', name: 'Alpes-Maritimes', region: 'PACA', genre: 'Jazz', count: 8, lat: 43.710, lng: 7.262 },
  { code: '83', name: 'Var', region: 'PACA', genre: 'R&B', count: 6, lat: 43.467, lng: 6.221 },
  { code: '84', name: 'Vaucluse', region: 'PACA', genre: 'Jazz', count: 4, lat: 44.056, lng: 5.051 },
  { code: '04', name: 'Alpes-de-Haute-Provence', region: 'PACA', genre: 'Folk', count: 2, lat: 44.092, lng: 6.236 },
  { code: '05', name: 'Hautes-Alpes', region: 'PACA', genre: 'Folk', count: 2, lat: 44.663, lng: 6.340 },

  // Corse
  { code: '2A', name: 'Corse-du-Sud', region: 'Corse', genre: 'Folk', count: 3, lat: 41.920, lng: 8.738 },
  { code: '2B', name: 'Haute-Corse', region: 'Corse', genre: 'Folk', count: 2, lat: 42.408, lng: 9.187 },
]

// Mapping genre → couleur
export function getDeptColor(genre: string): string {
  const colors: Record<string, string> = {
    'Rap': '#7B5CF5',
    'Électro': '#00C8C8',
    'Rock': '#E8002D',
    'Jazz': '#F5A800',
    'R&B': '#FF6B35',
    'Folk': '#5BAD6F',
  }
  return colors[genre] ?? '#888888'
}
