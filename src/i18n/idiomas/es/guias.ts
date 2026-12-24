/** Guías prácticas y resumen mensual. En `ruta`, la dirección de cada guía: sin acentos, en minúsculas y con guiones. */
const guias = {
  guias: {
    titulo: 'Guías',
    lema: 'Respuestas cortas a lo que más preocupa después de una filtración.',
    todas: 'Todas las guías',
    otras: 'Otras guías',
    fuentes: 'En qué nos basamos',
    lista: {
      documento: {
        ruta: 'han-filtrado-mi-documento-de-identidad',
        titulo: 'Han filtrado mi documento de identidad: qué hago',
        lema: 'Con una copia del documento es más fácil suplantarte que solo con el número. Esto es lo que conviene vigilar.',
        partes: [
          { t: 'Averigua qué ha salido', p: ['Pregunta a la entidad si se ha filtrado solo el número o también una foto o una copia del documento.'] },
          { t: 'Vigila lo que se haga a tu nombre', p: ['Revisa tus cuentas y desconfía de cartas, facturas o avisos de deudas que no reconozcas.', 'Pide a los registros de créditos y de morosos de tu país los datos que tienen sobre ti. La primera copia es gratuita.'] },
          { t: 'Si alguien ya ha usado tu identidad', p: ['Denúncialo a la policía y guarda una copia de la denuncia.', 'Envíala a la empresa donde hayan contratado algo a tu nombre y pide que lo anule y que borre la deuda.'] },
          { t: 'Cuándo renovarlo', p: ['Si ha salido una copia, pregunta a la policía o a la oficina que lo expide si debes renovarlo. En algunos países, el número no cambia al renovarlo.'] },
        ],
      },
      banco: {
        ruta: 'tienen-mi-numero-de-cuenta',
        titulo: 'Tienen mi número de cuenta: qué pueden hacer',
        lema: 'Pueden intentar cobrarte recibos domiciliados o hacerse pasar por tu banco.',
        partes: [
          { t: 'Lo primero', p: ['Avisa a tu banco y revisa los movimientos a menudo, también los pequeños.', 'Pregunta si puedes limitar qué empresas te pasan recibos domiciliados.'] },
          { t: 'Si ves un cargo que no has autorizado', p: ['Reclámalo a tu banco en cuanto lo veas: el plazo máximo es de trece meses.', 'El banco debe devolverte el dinero como muy tarde al final del día hábil siguiente. Solo puede retrasarlo si tiene motivos para sospechar que el fraude lo has cometido tú.', 'Un recibo domiciliado en euros que sí habías autorizado se puede devolver durante ocho semanas. En otras monedas, pregunta a tu banco.'] },
          { t: 'Cuidado con la llamada del «banco»', p: ['Quien tiene tu nombre y tu número de cuenta puede fingir que llama de tu banco. No des códigos ni claves y no muevas dinero a una «cuenta segura».', 'Cuelga y llama tú al número que aparece en tu tarjeta.'] },
        ],
      },
      clave: {
        ruta: 'mi-contrasena-ha-salido',
        titulo: 'Mi contraseña ha salido: cuáles cambiar primero',
        lema: 'El peligro no es solo la cuenta filtrada, sino todas las que tengan la misma contraseña.',
        partes: [
          { t: 'Cambia primero estas', p: ['La del servicio afectado y la de tu correo, porque con él se recuperan las demás.', 'Después, el banco, las tiendas con tu tarjeta guardada y las redes sociales, si usabas la misma contraseña o una parecida.'] },
          { t: 'Echa a quien ya haya entrado', p: ['Cierra las sesiones abiertas en otros dispositivos. En el correo, comprueba que nadie ha cambiado los datos de recuperación ni ha añadido un reenvío.'] },
          { t: 'También si estaba cifrada', p: ['Las contraseñas cifradas a veces se pueden descifrar, sobre todo si son cortas o comunes. Cámbiala igualmente.'] },
          { t: 'Activa la verificación en dos pasos', p: ['Así, a quien tenga tu contraseña le faltará el segundo paso. Suele estar en los ajustes de seguridad de cada cuenta.'] },
          { t: 'Una distinta para cada sitio', p: ['Un gestor de contraseñas las crea y las recuerda por ti.'] },
        ],
      },
      mensajes: {
        ruta: 'reconocer-un-mensaje-falso',
        titulo: 'Cómo reconocer un mensaje falso tras una filtración',
        lema: 'Con tus datos reales, un engaño parece mucho más creíble.',
        partes: [
          { t: 'Señales de alarma', p: ['Te mete prisa o miedo.', 'Te pide una contraseña, un código o un pago.', 'Quiere que entres por un enlace o que instales algo.', 'Usa datos tuyos para parecer de fiar. Que los sepa no prueba quién es.'] },
          { t: 'Cómo comprobarlo', p: ['No respondas ni uses el enlace. Entra tú en la web oficial o llama a un número que ya conozcas.', 'La entidad puede avisarte de verdad por correo, pero no necesita tu contraseña para hacerlo.'] },
          { t: 'Si ya has pulsado o has dado datos', p: ['Si has instalado algo, desconecta el equipo de internet, no lo uses para entrar en tus cuentas y pide ayuda.', 'Si has dado datos de la tarjeta o un código, llama a tu banco cuanto antes.', 'Si has escrito una contraseña, cámbiala en todos los sitios donde la uses, desde un equipo de confianza.', 'Guarda el mensaje y denúncialo.'] },
        ],
      },
      preguntar: {
        ruta: 'preguntar-a-una-empresa-por-tus-datos',
        titulo: 'Cómo preguntar a una empresa por tus datos',
        lema: 'Tienes derecho a saber qué datos tuyos tiene, y debe avisarte si una filtración supone un riesgo alto para ti. Preguntar es gratis.',
        partes: [
          { t: 'A quién escribir', p: ['Al delegado de protección de datos, si la entidad lo tiene. Su correo suele estar en la política de privacidad. Si no lo encuentras, escribe a atención al cliente.'] },
          { t: 'Qué pedir', p: ['Si tus datos están afectados y cuáles.', 'Qué ha pasado, desde cuándo y qué han hecho para arreglarlo.', 'Una copia de los datos que tienen sobre ti y con quién los han compartido.'] },
          { t: 'Cómo hacerlo', p: ['Escribe desde el correo con el que te conocen y guarda una copia. No envíes tu documento de identidad si no te lo piden con un motivo.'] },
          { t: 'Cuánto tiempo tienen', p: ['Un mes. Pueden ampliarlo otros dos si el caso es complejo, pero deben avisarte dentro del primer mes.', 'Si no contestan o la respuesta no te convence, puedes reclamar ante la autoridad de protección de datos.'] },
        ],
      },
      dinero: {
        ruta: 'me-piden-dinero-o-me-ofrecen-una-indemnizacion',
        titulo: 'Me piden dinero o me ofrecen una indemnización',
        lema: 'Después de una filtración pueden llegarte las dos cosas. Desconfía: muchas veces son un engaño.',
        partes: [
          { t: 'Si te amenazan con publicar tus datos', p: ['No pagues ni contestes: pagar no garantiza que los borren y puede traer más peticiones.', 'Guarda los mensajes y denúncialo a la policía.'] },
          { t: 'Si te ofrecen una compensación', p: ['Desconfía si llega sin haberla pedido, con un enlace, o si te piden una contraseña o un pago por adelantado.', 'Compruébalo en la web oficial de la entidad, sin usar el enlace del mensaje.'] },
          { t: 'Cuándo sí se puede reclamar', p: ['La ley de protección de datos te da derecho a una indemnización si la entidad la ha incumplido y eso te ha causado un daño, económico o moral.', 'La filtración sola no basta: tienes que demostrar el daño. El miedo fundado a que usen tus datos puede contar.', 'Se pide a la entidad o en los tribunales. La autoridad de protección de datos puede sancionar, pero no suele conceder indemnizaciones. Guarda facturas, denuncias y mensajes, y consulta antes a un abogado o a una asociación de consumidores.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'El mes en datos',
    lema: 'Un resumen de cada mes, hecho con los casos que recogemos.',
    casos: 'Casos del mes',
    anterior: 'Mes anterior: {x}',
    destacados: 'Casos de mayor riesgo',
    nota: 'Las cifras pueden cambiar un poco si más tarde se conocen casos de ese mes.',
    base: 'Casos de este mes en los que consta el tipo de dato: {x}.',
    otros: 'Otros meses',
  },
}

export type Guias = typeof guias
export default guias
