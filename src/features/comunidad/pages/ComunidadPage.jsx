import styles from './ComunidadPage.module.css'
import ListaComentarios from '../components/ListaComentarios'

function ComunidadPage() {
  return (
    <section className={styles.module}>
      <h1>Comunidad y Reseñas</h1>
      <p>Comparte experiencias, puntúa preparaciones y sigue recomendaciones de otros usuarios.</p>
      <ListaComentarios />
    </section>
  )
}

export default ComunidadPage
