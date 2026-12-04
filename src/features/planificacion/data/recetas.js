const receta = (id, nombre, tiempo, kcal, marca = '') => ({ id, nombre, tiempo, kcal, marca });

export const recetas = [
  receta(1, 'Pasta', 25, 400),
  receta(2, 'Arroz', 20, 300),
  receta(3, 'Sopa', 35, 220),
  receta(4, 'Tortilla', 15, 250),
  receta(5, 'Ajiaco santafereño', 60, 480),
  receta(6, 'Arepa con queso y jamón', 15, 330),
  receta(7, 'Pasta cremosa con Salchicha Ranchera Zenú', 25, 450, 'Zenú'),
  receta(8, 'Fettuccine ligero con Jamón Pietrán', 20, 320, 'Pietrán · Doria'),
  receta(9, 'Mousse de maracuyá con Galletas Ducales', 15, 280, 'Ducales'),
  receta(10, 'Café Sello Rojo con Galletas Noel', 10, 180, 'Sello Rojo · Noel'),
  receta(11, 'Sándwich de Jamón Pietrán y aguacate', 10, 290, 'Pietrán'),
];