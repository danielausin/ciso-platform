# CISO Platform

Cuadro de mando de ciberseguridad con dos vistas de los mismos datos: una para el CISO estratégico y otra para el técnico. Es un prototipo hecho con Google AI Studio. **Todos los datos son sintéticos.**

![Vista estratégica](docs/captura.png)

## Problema

Dirección pregunta por riesgo, cumplimiento y presupuesto. El equipo técnico necesita vulnerabilidades, alertas y cobertura de detección. Un único informe no sirve a los dos.

## Qué incluye

- **CISO estratégico:** indicadores de riesgo, cumplimiento (ISO 27001 y NIST CSF 2.0), estado del SGSI, proveedores y presupuesto.
- **CISO técnico:** vulnerabilidades, SOC, inteligencia de amenazas, threat hunting y cumplimiento detallado.
- **Dos agentes con Gemini:** uno estima el impacto de negocio de un incidente y otro reparte el presupuesto por línea de negocio.

## Decisiones de diseño

- **El rol cambia la navegación.** Cada perfil ve solo las pantallas que usa para decidir.
- **El agente de presupuesto responde con un esquema JSON.** Así la aplicación puede validar y mostrar la respuesta sin interpretar texto libre.
- **Los costes viajan en cada petición.** El modelo trabaja con las cifras de la aplicación, no con las que recuerde.

## Cómo ejecutarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

Los agentes son opcionales. Para activarlos, copia `.env.example` como `.env.local` y añade tu clave de [Google AI Studio](https://aistudio.google.com/app/apikey).

## Límites

- La clave solo se usa en desarrollo local; `npm run build` la excluye. Para publicar los agentes haría falta un servidor que guarde la clave.
- No hay autenticación ni conexión con sistemas reales.

## Tecnología

React, TypeScript, Vite, Tailwind CSS, Recharts y la API de Gemini.
