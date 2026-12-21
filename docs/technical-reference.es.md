# Nora — Referencia técnica

[English](technical-reference.md) · [README](../README.es.md)

## Datos locales

| Clave                  | Contenido                                                       |
| ---------------------- | --------------------------------------------------------------- |
| `customers.v1`         | Clientes y sus direcciones                                      |
| `estimates.v1`         | Presupuestos con ítems y copia de datos del cliente             |
| `business-profile.v1`  | Perfil del proveedor y referencia al logo                       |
| `estimate-recovery.v1` | Formularios de presupuesto incompletos y editores interrumpidos |
| `visits.v1`            | Visitas y seguimientos de la agenda                             |

Un cambio de esquema exige una migración explícita. Los formularios sin guardar sobreviven al cambio de pestaña durante la sesión, y volver atrás pide confirmación antes de descartar cambios.

## Contratos y límites

**Presupuestos.** Los precios son centavos enteros no negativos. Las cantidades son positivas, hasta 1.000.000 y con hasta tres decimales; los subtotales redondean half-up y los totales suman los subtotales redondeados. No hay conversión de moneda, impuestos ni descuentos. El estado del presupuesto es solo seguimiento local.

**PDF.** Los datos del proveedor se leen al exportar. Una copia con nombre único queda en `cache/estimate-pdfs` y las copias de más de 24 horas se eliminan en exportaciones posteriores. Compartir no elige destinatario, no confirma la entrega ni cambia el estado del presupuesto.

**Logo.** JPG, PNG o WebP de hasta 5 MB, copiado al directorio privado `business-logos`; el original de la galería nunca se modifica.

**Acciones de contacto.** `tel:`, `https://wa.me`, `mailto:` y un enlace de búsqueda en Google Maps.

**Agenda y avisos.** Solo se programan las visitas pendientes con un aviso futuro. Los avisos se programan a las 08:00 si la visita no tiene hora y 30 minutos antes si la tiene; Android puede demorar la entrega. El identificador nativo de la notificación es el UUID de la visita, por lo que reprogramar reemplaza el aviso anterior; las operaciones sobre avisos se ejecutan una por una y se concilian al iniciar, al abrir la agenda y tras restaurar una copia. El permiso de notificaciones se pide al programar el primer aviso; sin él, las visitas se guardan sin aviso. Tocar un aviso abre la visita, esperando cualquier guardado en curso y respetando las ediciones sin guardar. La sincronización con el calendario del dispositivo y los avisos de vigencia de presupuestos no están implementados. Expo Go SDK 57 admite estos avisos locales; solo el push remoto no está disponible allí.

**Copia de seguridad.** Cada archivo `copia-nora-YYYY-MM-DD-<identificador>.json` usa el formato versión 1 y admite las cinco claves anteriores y un logo opcional en base64. El límite de 40 MiB rige al exportar y al importar. Antes de restaurar se validan el formato, los registros, el logo y la unicidad de identificadores y números de presupuesto. El logo requiere perfil de negocio, admite hasta 5 MiB y 16 megapíxeles y debe poder usarse en el PDF. Al confirmar, una transacción reemplaza los datos locales y luego se reconstruyen los avisos. La ruta del logo y la marca de aviso son propias de cada instalación.
