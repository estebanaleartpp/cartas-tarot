// Yes / no / maybe tendency of each major arcana for the one-card reading, indexed like majors (0 = El Loco)
export const ANSWER_LABELS = { si: 'Sí', no: 'No', quiza: 'Quizá' }

export const YES_NO = [
  ['si', 'Sí, si te animas a empezar sin tenerlo todo resuelto.'],
  ['si', 'Sí: tienes los recursos para dar el primer paso.'],
  ['quiza', 'Quizá: todavía hay algo que no sabes, observa antes de actuar.'],
  ['si', 'Sí, sobre todo si se trata de cuidar algo que quieres ver crecer.'],
  ['si', 'Sí, con orden y límites claros.'],
  ['si', 'Sí, si sigues un camino conocido o pides consejo a alguien con experiencia.'],
  ['si', 'Sí, siempre que la elección esté de acuerdo con lo que valoras.'],
  ['si', 'Sí: es momento de avanzar con decisión.'],
  ['si', 'Sí, con paciencia y sin forzar las cosas.'],
  ['quiza', 'Quizá: antes de responder conviene tomarse un tiempo a solas.'],
  ['si', 'Sí: las circunstancias se mueven a tu favor, aunque no todo depende de ti.'],
  ['quiza', 'Quizá: la respuesta depende de los hechos y de lo justo que sea para todas las partes.'],
  ['quiza', 'Quizá, pero no ahora: la situación pide una pausa y otra perspectiva.'],
  ['no', 'No en la forma que imaginas: algo tiene que terminar antes de que empiece lo nuevo.'],
  ['si', 'Sí, sin prisas y buscando el punto medio.'],
  ['no', 'No: revisa si te mueve el deseo o una dependencia.'],
  ['no', 'No: lo que planteas puede venirse abajo, mejor no forzarlo.'],
  ['si', 'Sí: hay motivos para confiar.'],
  ['no', 'No por ahora: hay confusión y conviene separar los miedos de los hechos.'],
  ['si', 'Sí, con claridad.'],
  ['si', 'Sí, si es una segunda oportunidad o una decisión que llevas tiempo revisando.'],
  ['si', 'Sí: es el cierre de un ciclo que salió bien.'],
].map(([answer, reason]) => ({ answer, reason }))
