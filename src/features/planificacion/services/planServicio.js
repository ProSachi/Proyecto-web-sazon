import { menus } from '@/features/planificacion/data/menus';
import { recetas } from '@/features/planificacion/data/recetas';
import { listaMercadoInicial } from '@/features/planificacion/data/listaMercado';
import { SIMULATED_LATENCY_MS } from '@/core/api/api.config';

let planes = structuredClone(menus);
let listaMercado = structuredClone(listaMercadoInicial);

const responder = (datos) =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(datos)), SIMULATED_LATENCY_MS));

const buscarPlan = (semana) => {
  const plan = planes.find((item) => item.semana === Number(semana));
  if (!plan) throw new Error(`No existe un plan para la semana ${semana}.`);
  return plan;
};

const guardarAsignaciones = (semana, transformar) => {
  const actual = buscarPlan(semana);
  const nuevo = { ...actual, asignaciones: transformar(actual.asignaciones) };
  planes = planes.map((item) => (item.id === nuevo.id ? nuevo : item));
  return responder(nuevo);
};

export const planServicio = {
  async listarTodos() {
    return responder(planes);
  },

  async obtenerPlanSemanal(semana) {
    return responder(buscarPlan(semana));
  },

  async obtenerRecetas() {
    return responder(recetas);
  },

  async agregarAsignacion(semana, asignacion) {
    return guardarAsignaciones(semana, (lista) => [...lista, asignacion]);
  },

  async quitarAsignacion(semana, indice) {
    return guardarAsignaciones(semana, (lista) => lista.filter((_, i) => i !== indice));
  },

  async vaciarPlan(semana) {
    return guardarAsignaciones(semana, () => []);
  },

  async crearPlan({ nombre, semana }) {
    const nombreLimpio = nombre.trim();
    const numero = Number(semana);

    if (!nombreLimpio) throw new Error('El nombre del plan es obligatorio.');
    if (!Number.isInteger(numero) || numero < 1 || numero > 53) {
      throw new Error('La semana debe ser un número entre 1 y 53.');
    }
    if (planes.some((item) => item.semana === numero)) {
      throw new Error(`Ya existe un plan para la semana ${numero}.`);
    }

    const id = Math.max(0, ...planes.map((item) => item.id)) + 1;
    const nuevo = { id, semana: numero, nombre: nombreLimpio, asignaciones: [] };
    planes = [...planes, nuevo];
    return responder(nuevo);
  },

  async obtenerListaMercado() {
    return responder(listaMercado);
  },

  async marcarItemComprado(idItem, estado) {
    if (typeof estado !== 'boolean') {
      throw new Error('El estado de compra debe ser verdadero o falso.');
    }
    if (!listaMercado.some((item) => item.id === idItem)) {
      throw new Error(`No existe el ítem ${idItem} en la lista de mercado.`);
    }

    listaMercado = listaMercado.map((item) =>
      item.id === idItem ? { ...item, comprado: estado } : item,
    );
    return responder(listaMercado.find((item) => item.id === idItem));
  },
};