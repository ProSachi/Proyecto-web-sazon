const asignar = (dia, tiempoComida, idReceta) => ({ dia, tiempoComida, idReceta });
const plan = (id, semana, nombre, asignaciones) => ({ id, semana, nombre, asignaciones });

export const menus = [
  plan(1, 34, 'Semana Principal', [
    asignar('lunes', 'almuerzo', 1),
    asignar('martes', 'almuerzo', 2),
    asignar('miercoles', 'cena', 3),
    asignar('jueves', 'desayuno', 4),
    asignar('viernes', 'almuerzo', 5),
  ]),
  plan(2, 35, 'Semana Fitness', [asignar('martes', 'almuerzo', 8), asignar('miercoles', 'merienda', 9)]),
  plan(3, 36, 'Semana Familiar', [asignar('martes', 'almuerzo', 5), asignar('sabado', 'cena', 1)]),
  plan(4, 37, 'Semana Rápida', [asignar('miercoles', 'desayuno', 4), asignar('domingo', 'almuerzo', 2)]),
  plan(5, 38, 'Semana Antojos', [asignar('viernes', 'cena', 6)]),
];