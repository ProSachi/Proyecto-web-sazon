export const DIAS_SEMANA = [
  { clave: 'lunes', nombre: 'Lunes', corto: 'Lun' },
  { clave: 'martes', nombre: 'Martes', corto: 'Mar' },
  { clave: 'miercoles', nombre: 'Miércoles', corto: 'Mié' },
  { clave: 'jueves', nombre: 'Jueves', corto: 'Jue' },
  { clave: 'viernes', nombre: 'Viernes', corto: 'Vie' },
  { clave: 'sabado', nombre: 'Sábado', corto: 'Sáb' },
  { clave: 'domingo', nombre: 'Domingo', corto: 'Dom' },
];

export const TIEMPOS_COMIDA = [
  { clave: 'desayuno', nombre: 'Desayuno' },
  { clave: 'almuerzo', nombre: 'Almuerzo' },
  { clave: 'merienda', nombre: 'Merienda' },
  { clave: 'cena', nombre: 'Cena' },
];

const recetasDelBloque = (asignaciones, recetas, dia, tiempo) =>
  asignaciones.flatMap((item, indice) => {
    if (item.dia !== dia || item.tiempoComida !== tiempo) return [];
    const receta = recetas.find((r) => r.id === item.idReceta);
    return receta ? [{ ...receta, indice }] : [];
  });

export const organizarSemana = (asignaciones = [], recetas = []) =>
  DIAS_SEMANA.map((dia) => ({
    ...dia,
    comidas: TIEMPOS_COMIDA.map((tiempo) => ({
      ...tiempo,
      recetas: recetasDelBloque(asignaciones, recetas, dia.clave, tiempo.clave),
    })),
  }));

export const calcularResumen = (dias) => {
  const bloques = dias.flatMap((dia) => dia.comidas);
  const lista = bloques.flatMap((bloque) => bloque.recetas);

  return {
    totalRecetas: lista.length,
    bloquesLlenos: bloques.filter((b) => b.recetas.length > 0).length,
    totalBloques: bloques.length,
    minutos: lista.reduce((total, r) => total + r.tiempo, 0),
    kcal: lista.reduce((total, r) => total + r.kcal, 0),
  };
};

const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export const filtrarRecetas = (recetas, consulta) =>
  recetas.filter((r) => normalizar(r.nombre).startsWith(normalizar(consulta)));