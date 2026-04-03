# CONTEXT - web_moderna

## Objetivo
Construir una base frontend en React + Vite con TypeScript estricto para escalar por servicios, manteniendo DRY y separacion clara entre capas de UI y logica.

## Reglas de arquitectura por servicios
- Cada dominio vive en `src/services/<nombre-servicio>/`.
- Dentro del servicio usar:
- `pages/` para pantallas del servicio.
- `components/` para componentes usados solo por esas paginas.
- `service/` para acceso a datos, mocks, mapeos y utilidades de negocio del servicio.
- `types/` para contratos del dominio del servicio.
- `src/layout/` contiene layouts globales fuera de servicios.
- `src/components/` contiene componentes globales reutilizables por varios servicios.
- `src/app/` controla bootstrap, providers y router global.

## Convenciones DRY
- Evitar duplicar formatos y transformaciones: centralizar en `src/shared/utils/`.
- Reutilizar tipados compartidos del servicio en lugar de redefinir interfaces.
- Mantener tokens de diseno en `src/shared/styles/_tokens.scss`.
- Reusar mixins de layout/responsive desde `src/shared/styles/_mixins.scss`.
- Componentes pequenos, con una responsabilidad clara y nombres BEM en SCSS.

## Estructura oficial
```txt
src/
  app/
  layout/
  components/
  pages/
  shared/
    styles/
    utils/
  services/
    tienda3d/
      pages/
      components/
      service/
      types/
```

## Checklist de calidad
- Router global funcional con ruta principal y fallback 404.
- El servicio mantiene desacople entre UI y acceso de datos.
- Tipado estricto sin `any` implicitos.
- Estilos organizados con SCSS + BEM.
- Utilidades compartidas para formatos repetibles.
- Pruebas minimas para render principal, 404 y utilidades.

## Prompt Context Template
Usa este bloque al iniciar nuevos prompts para mantener consistencia:

```md
Proyecto: web_moderna
Stack: React + Vite + TypeScript estricto
Arquitectura: por servicios (pages/components/service/types)
Global: layout en src/layout, componentes globales en src/components
Estilos: SCSS + BEM + tokens/mixins compartidos
Regla DRY: centralizar utilidades y tipados, no duplicar logica
Servicio activo: tienda3d
```

## Skill Visual del Proyecto
- Referencia principal de diseño: `SKILL_FRONTEND_PROYECTO.md`.
- Antes de cambios de UI, usar esa guia como regla de color, tipografia, imagenes, cards y motion.
