# Orion Studio — Prototipo Web Frontend (Multipage)

Prototipo funcional de interfaz web (solo **Frontend** con **HTML5**, **CSS3** y **JavaScript** vanilla) para **Orion Studio**, diseñado a partir de las pantallas del flujo de usuario y administración del sistema.

## Identidad Visual y Tipografía
- **Paleta de colores:** Fondo oscuro principal (`#141517`), tarjetas y paneles (`#1E2024`), campos de entrada (`#18191C`), bordes sutiles (`#2C2F36`) y acento dorado principal (`#E5B928`).
- **Tipografías:** `Playfair Display` para títulos y `Plus Jakarta Sans` para textos de interfaz y lectura.
- **Marcadores de imagen:** Las fotografías y recursos gráficos están reemplazados por bloques visuales punteados con la etiqueta **`ACÁ VA LA IMAGEN`** para facilitar el prototipado y la posterior integración de activos finales.

## Estructura del Proyecto
```text
orion-studio-multipage/
├── index.html                  # Inicio, filosofía, servicios destacados y galería
├── servicios.html              # Catálogo de servicios con filtros por categoría
├── portafolio.html             # Portafolio de autor y curaduría de estilos
├── barberos.html               # Selección de especialistas disponibles
├── agenda.html                 # Selección de fecha y franjas horarias (mañana/tarde)
├── confirmacion.html           # Revisión final previa a la confirmación
├── reserva-confirmada.html     # Comprobante de cita agendada
├── mis-citas.html              # Gestión de citas (reagendar y cancelar)
├── registrar-pago.html         # Registro de pagos de servicios (módulo admin)
├── reportes.html               # Reportes, KPIs y búsqueda de transacciones
├── login.html                  # Inicio de sesión
├── registro.html               # Registro de nuevo cliente
├── registrar-barbero.html      # Alta de nuevos barberos en el equipo
├── contacto.html               # Información de contacto y formulario de consulta
├── css/
│   └── styles.css              # Estilos globales, diseño responsivo y placeholders
└── js/
    └── app.js                  # Estado, renderizado dinámico y persistencia en localStorage
