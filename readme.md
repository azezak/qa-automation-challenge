# QA Automation Framework

Framework de automatización desarrollado con Playwright y TypeScript para pruebas UI y API.

## Tecnologías
-	Playwright
-	TypeScript
-	Node.js
-	ESLint
-	Prettier
-	Dotenv

## Requisitos Previos
-	Node.js (Node.js 24)
-	Git

## Verificar instalación:
-	node -v
-	npm -v
-	git --version

## Instalación
git clone https://github.com/azezak/qa-automation-challenge.git
cd qa-automation-challenge

Instalar dependencias:
npm ci

Instalar el navegador Chormium:
npx playwright install chromium

Dependencias Principales
Presentes en Package.json

## Configuración
Crear un archivo “.env” en la raíz del proyecto:
UI_BASE_URL= https://demowebshop.tricentis.com
API_BASE_URL= https://www.mercadolibre.com.ar
 
## Ejecución de Pruebas:

-	Ejecutar todos los tests: npm test
-	Ejecutar pruebas UI: npm run test:ui
-	Ejecutar pruebas UI con el navegador visible: npm run test:headed
-	Ejecutar pruebas API: npm run test:api
-	Ejecutar una prueba específica: npx playwright test nombre-del-test.spec.ts

### Falla intencional:

El framework incluye un test diseñado para fallar deliberadamente, con el objetivo de demostrar la captura automática de evidencias. El resultado esperado de la ejecución completa es de siete pruebas exitosas y una fallida intencionalmente. La falla intencional genera un código de salida distinto de cero.
Ejecutar únicamente la falla intencional: npx playwright test --project=ui forced-failure.spec.ts

## Prueba de API:

Endpoint: GET https://www.mercadolibre.com.ar/menu/departments

La prueba valida el código de respuesta HTTP 200 y la existencia de la propiedad `departments` como un array dentro del JSON.  Durante la implementación, las peticiones mediante APIRequestContext y Chromium en modo headless devolvieron HTTP 403 Forbidden. Por este motivo, se utiliza Chromium en modo headed y la API Response de Playwright para validar la respuesta HTTP. Esta validación se realiza mediante el navegador y requiere
un entorno gráfico para su ejecución.

## Reportes
Abrir el reporte HTML:
npm run report

## Evidencias
El framework está configurado para generar automáticamente:
-	Screenshots en fallos de UI
-	Videos en fallos UI
-	Playwright Trace en fallos
Estas evidencias quedan disponibles desde el reporte HTML para facilitar el análisis de errores.
