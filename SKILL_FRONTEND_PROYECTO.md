# SKILL FRONTEND - web_moderna

Guia general de diseño e implementacion visual para este proyecto.
Esta documentacion define criterios reutilizables para mantener consistencia en todos los servicios y pantallas.

## 1) Direccion Visual General
- Estilo: tecnologico-premium, oscuro, limpio, con contraste alto.
- Sensacion: moderno, profesional, enfocado en producto real (impresion 3D).
- Regla principal: menos ruido visual, mas jerarquia clara.

## 2) Paleta de Color (Base)
- Fondo principal: `#0B1018`
- Superficie (cards/paneles): `#111927`
- Texto principal: `#EEF3FF`
- Texto secundario: `#A8B4C7`
- Acento principal: `#FF7A2F`
- Acento secundario (hover/detalle): `#FFB075`
- Lineas/divisores: `#2A3548`

### Uso rapido
- Fondo de pagina: color oscuro + gradientes sutiles.
- Botones primarios: acento naranja.
- Informacion secundaria: tono muted, nunca gris muy claro plano.
- Bordes: discretos, no invasivos.

## 3) Tipografia
- Display (titulos): `Fraunces`
- Body (contenido): `Sora`
- Jerarquia:
- H1 potente, 2-3 lineas maximo en desktop.
- H2 claro por seccion.
- Texto de apoyo corto y escaneable.

## 4) Imagenes y Video
- Imagenes/video deben apoyar narrativa del producto, no ser decoracion vacia.
- Evitar cortes bruscos entre bloques visuales:
- Usar degradados de mezcla arriba/abajo de secciones multimedia.
- En hero/video, priorizar legibilidad del texto con overlays suaves.
- Para secuencias frame-by-frame:
- Scroll progresivo estable.
- Preload ligero de frames.
- Composicion responsive sin saltos.

## 5) Cards y Superficies
- Cards de catalogo: superficie oscura, elevacion suave, hover limpio.
- Cards narrativas sobre video:
- Pueden ser transparentes si el contraste del texto es correcto.
- Sin bordes notorios si el layout ya tiene separacion visual clara.
- Titulo en color acento y subtitulo con color complementario.

## 6) Motion y Scroll
- Motion breve y con proposito.
- Entradas suaves (`easeOut`, duraciones cortas).
- Evitar animaciones constantes sin valor.
- En scroll-driven sections:
- Progreso lineal.
- Sin congelamientos.
- El contenido textual debe aparecer por etapas.

## 7) Reglas de Implementacion (Arquitectura)
- Mantener DRY:
- Tokens en `src/shared/styles/_tokens.scss`.
- Utilidades en `src/shared/utils/`.
- Configuracion de contenido visual en `service/`.
- UI por servicio en `src/services/<servicio>/components`.
- Componentes globales reutilizables en `src/components`.

## 8) Checklist de Calidad Visual
- Contraste legible en desktop y movil.
- Transiciones entre secciones sin “corte feo”.
- Tipografia consistente con jerarquia clara.
- Colores dentro de la paleta definida.
- Cards e imagenes alineadas con el tono oscuro del producto.

## 9) Prompt Base Recomendado
Usar este bloque al pedir cambios de UI:

```md
Aplicar SKILL_FRONTEND_PROYECTO.md como guia principal.
Mantener identidad oscura premium de web_moderna.
Usar paleta/tipografia/cards/motion segun skill.
Respetar arquitectura por servicios y DRY.
```
