# Documentación técnica — ANGELSECUNDINO.ME

**Autor:** Angel Secundino Sanchez  
**Proyecto:** Portafolio personal de Tecnologías de la Información  
**Repositorio:** [Elsecu/angelsecundino.me](https://github.com/Elsecu/angelsecundino.me)  
**Rama principal:** main  
**Dominio:** [https://angelsecundino.me](https://angelsecundino.me)  
**Fecha de documentación:** 15 de diciembre de 2026

> Esta guía registra el desarrollo del portafolio y la migración de su alojamiento a AWS Amplify Gen 3 con un dominio registrado en Namecheap. El propietario confirmó que el dominio principal quedó configurado. La conexión automática de GitHub a Amplify y la activación independiente de www permanecen como opciones por verificar. Las pruebas locales se realizaron durante el desarrollo; el entorno de asistencia no pudo comprobar directamente el estado remoto de AWS debido a restricciones de red.

## Índice

1. [Objetivo y alcance](#1-objetivo-y-alcance)
2. [Arquitectura](#2-arquitectura)
3. [Desarrollo y funcionalidades](#3-desarrollo-y-funcionalidades)
4. [Estructura del repositorio](#4-estructura-del-repositorio)
5. [Preparación y pruebas locales](#5-preparación-y-pruebas-locales)
6. [Configuración de AWS Amplify Gen 3](#6-configuración-de-aws-amplify-gen-3)
7. [Despliegue en AWS](#7-despliegue-en-aws)
8. [Configuración del dominio en Namecheap](#8-configuración-del-dominio-en-namecheap)
9. [Actualizaciones y control de versiones](#9-actualizaciones-y-control-de-versiones)
10. [Seguridad y mantenimiento](#10-seguridad-y-mantenimiento)
11. [Estado final](#11-estado-final)
12. [Referencias](#12-referencias)

---

## 1. Objetivo y alcance

Desarrollar un sitio web personal para presentar el perfil profesional, conocimientos técnicos, experiencia laboral, formación académica y proyectos de cloud, redes, ciberseguridad e infraestructura de Angel Secundino.

Además de mejorar el sitio, el proyecto contempla su publicación en AWS, el uso del dominio angelsecundino.me y el control de versiones mediante el repositorio existente de GitHub.

Requisitos principales:

- Diseño minimalista, profesional y adaptable a diferentes tamaños de pantalla.
- Páginas independientes y navegación clara.
- Contenido bilingüe en español e inglés.
- Temas claro y oscuro.
- Animaciones discretas y elementos interactivos.
- Evidencias visuales de los proyectos.
- Exclusión de credenciales, documentos privados y archivos locales.
- Hosting estático con HTTPS y dominio personalizado.

## 2. Arquitectura

El portafolio es un **sitio estático multipágina**. HTML, CSS y JavaScript se ejecutan en el navegador. No requiere un backend, base de datos, autenticación de visitantes ni una máquina virtual dedicada.

El despliegue realizado se basa en preparar únicamente los archivos públicos en una carpeta de salida y cargarlos mediante AWS CLI. La integración automática con GitHub queda como una mejora opcional.

~~~mermaid
flowchart LR
    A["Código local: HTML, CSS, JS e imágenes"] --> B["Build de archivos públicos"]
    B --> C["dist/"]
    C -->|"AWS CLI: deploy --prebuilt"| D["AWS Amplify Gen 3"]
    D --> E["Preview"]
    D --> F["Production"]
    G["DNS de Namecheap"] -->|"Registro A"| F
    H["GitHub: main"] -.->|"Integración automática opcional"| D
    F --> I["Visitantes: HTTPS"]
~~~

| Componente | Función |
|---|---|
| Ubuntu y Node.js | Desarrollo local y preparación de archivos |
| HTML5 | Estructura y contenido de las páginas |
| CSS | Diseño adaptable, temas y animaciones |
| JavaScript | Traducciones, preferencias, navegación y visor |
| Git y GitHub | Control de versiones |
| AWS CLI | Administración y despliegue de Amplify |
| AWS Amplify Gen 3 | Hosting de los entornos preview y production |
| Namecheap | Registro del dominio y administración DNS |
| Certificado administrado por Amplify | HTTPS del dominio personalizado |

No se crearon manualmente servidores EC2, clústeres EKS, balanceadores, VPC o bases de datos. Amplify gestiona el hosting estático.

## 3. Desarrollo y funcionalidades

### 3.1 Evolución del diseño

El sitio inicialmente presentaba todo el contenido en una sola página. Se separó en seis páginas, se amplió el ancho máximo de escritorio a 1600 px y se incrementó el tamaño de la tipografía. Se conserva una apariencia minimalista y una distribución adaptable.

| Página | Finalidad |
|---|---|
| index.html | Presentación, disponibilidad, enfoque técnico y proyectos destacados |
| about.html | Trayectoria personal y orientación profesional |
| projects.html | Seis proyectos principales y cuatro repositorios adicionales |
| skills.html | Habilidades técnicas y tecnologías de los proyectos |
| experience.html | Experiencia, educación, certificaciones e idiomas |
| contact.html | Información de contacto profesional |

Se eliminaron las secciones experimentales Articles y Homelab para evitar información redundante.

### 3.2 Actualización profesional

Se utilizó un cuestionario para verificar el contenido. Se actualizó la situación académica, experiencia laboral, acreditaciones de AWS Academy, certificados de inglés y certificaciones en preparación. Se reorganizaron las habilidades por Cloud, Networking, DevOps, sistemas, virtualización, ciberseguridad y bases de datos.

Los CV no se generan automáticamente. Los botones de descarga quedan ocultos hasta recibir las versiones oficiales aprobadas para publicar.

### 3.3 Evidencias de proyectos

| Proyecto principal | Portada |
|---|---|
| Resilium | images_pro/resilium.png |
| Hybrid Cloud DR | images_pro/Faillover.png |
| LAMP / SuiteCRM | images_pro/LAMP.png |
| mini-servicios | images_pro/microservices.png |
| Stock-Flow | images_pro/stockflow.png |
| MonitorCamaras | images_pro/MonitorCamaras.png |

Los cuatro repositorios adicionales corresponden a angelsecundino.me, TizenLiteBrowser, API Practice Sale System y Scripting & Automation. Los proyectos compartidos Resilium y Stock-Flow están enlazados a los repositorios donde se realizó el trabajo de ambos colaboradores.

El favicon actual es images_pro/logo.svg.

### 3.4 Funciones implementadas

- **Traducción:** el sitio presenta inglés por defecto y utiliza los atributos data-es y data-es-label para cambiar textos y etiquetas al español. La selección persiste con localStorage.
- **Temas:** el modo inicial sigue la preferencia del sistema; los visitantes pueden elegir claro u oscuro y guardar esa elección localmente.
- **Responsive:** la composición se reorganiza conforme al ancho de pantalla. En móviles, el menú se desliza horizontalmente y mantiene visible la sección actual.
- **Animaciones:** entradas escalonadas, transiciones al desplazar la página, movimiento de iconos y barra de progreso de lectura. Se respeta prefers-reduced-motion.
- **Visor de proyectos:** las imágenes se abren superpuestas dentro de la misma pestaña mediante el elemento HTML dialog. Permite ampliación, cierre mediante la X, clic fuera de la imagen o Escape, y restaura el foco.
- **Accesibilidad:** enlaces reales, etiquetas descriptivas, interacción por teclado y alternativas cuando algunas funciones de JavaScript no están disponibles.

## 4. Estructura del repositorio

~~~text
my_page/
├── index.html
├── about.html
├── projects.html
├── skills.html
├── experience.html
├── contact.html
├── styles.css
├── app.js
├── images_pro/
│   ├── resilium.png
│   ├── Faillover.png
│   ├── LAMP.png
│   ├── microservices.png
│   ├── stockflow.png
│   ├── MonitorCamaras.png
│   └── logo.svg
├── assets/
│   └── favicon.svg            # Icono anterior, no se publica actualmente
├── scripts/
│   └── build-amplify.mjs
├── amplify.jsonc
├── .amplifyignore
├── .gitignore
├── README.md
├── DOCUMENTACION.md
├── LICENSE
└── dist/                      # Resultado generado; excluido de Git
~~~

Los archivos de configuración personal, credenciales, metadatos de Git, depósitos temporales y documentos privados de la carpeta de trabajo no deben formar parte del contenido público.

## 5. Preparación y pruebas locales

### 5.1 Herramientas utilizadas

En el entorno local se encontraron Node.js 22.22.1, AWS CLI v2.43.7, Git y la skill AWS Amplify instalada en ~/.agents/skills/aws-amplify/. No se necesita instalar paquetes de npm para preparar el sitio.

### 5.2 Generar los archivos de publicación

~~~bash
cd /home/secu/Desktop/personal_project/my_page
node scripts/build-amplify.mjs
~~~

El script de build utiliza exclusivamente módulos de Node.js. Comprueba que los archivos públicos existan dentro del proyecto, verifica referencias relativas en las páginas HTML y copia una lista explícita de archivos a dist/. Si encuentra un archivo inesperado en la salida, detiene el build en lugar de publicarlo o borrarlo.

Resultado comprobado durante la preparación inicial:

~~~text
Static portfolio prepared: 15 files, 2.17 MiB in dist/
~~~

Los 15 archivos corresponden a seis páginas HTML, CSS, JavaScript, seis portadas y el favicon. La carpeta dist/ se reconstruye para cada nueva versión y no se sube al repositorio.

### 5.3 Vista previa local

~~~bash
python3 -m http.server 8000 --directory dist
~~~

Abrir [http://localhost:8000](http://localhost:8000). Servir únicamente dist/ ayuda a evitar la exposición accidental del resto de la carpeta.

Lista de comprobación:

- [ ] Las seis páginas y sus enlaces responden.
- [ ] Las portadas y el favicon cargan.
- [ ] El visor de imágenes permite ampliar y cerrar.
- [ ] Los idiomas y el tema se conservan entre páginas.
- [ ] El menú funciona mediante desplazamiento lateral en móvil.
- [ ] La página no genera desbordamientos horizontales no deseados.

Durante el desarrollo se realizaron pruebas de estructura HTML, rutas de archivos, sintaxis CSS y JavaScript, persistencia de preferencias y comportamiento de interacciones mediante simulaciones de código.

## 6. Configuración de AWS Amplify Gen 3

Se preparó el archivo amplify.jsonc:

~~~json
{
  "name": "angelsecundino",
  "deploy": {
    "install": "true",
    "build": "node scripts/build-amplify.mjs",
    "output_directory": "dist"
  }
}
~~~

| Parámetro | Descripción |
|---|---|
| name | Nombre real de la aplicación de Amplify |
| install | Ejecuta true; no requiere instalación de dependencias |
| build | Ejecuta el script que copia los archivos autorizados |
| output_directory | Carpeta pública generada: dist |

Se utiliza **Amplify Gen 3**, como indica la skill instalada, en lugar de mezclar los comandos de generaciones anteriores. Por esta razón no se requiere amplify.yml ni un backend de Amplify.

El sitio dispone de múltiples páginas HTML reales, por lo que tampoco fue necesario configurar una reescritura global a index.html.

### Archivos de protección

| Archivo | Función |
|---|---|
| .gitignore | Excluye credenciales, documentos privados, archivos temporales y resultados generados del control de versiones |
| .amplifyignore | Restringe los archivos enviados cuando el despliegue se realiza a partir de fuentes |
| scripts/build-amplify.mjs | Limita lo que se copia a la carpeta pública dist/ |

Las tres protecciones son complementarias. Un .gitignore no elimina información que ya hubiera sido versionada.

## 7. Despliegue en AWS

### 7.1 Autenticación y comprobación de la cuenta

Desde la terminal local:

~~~bash
aws login
aws amplifygen3 app list
aws configure get region
~~~

Se observó us-west-1 como región predeterminada del perfil local durante la revisión. La aplicación debe administrarse en la región en la que realmente se creó. Si se seleccionó otra región, utilizar de manera consistente esa región en todos los comandos.

**Incidencia:** el entorno de asistencia no tenía permiso de red para conectarse a AWS STS ni al servicio de autenticación. Por ello el propietario realizó la autenticación y el despliegue desde su propia terminal. No se compartieron claves ni tokens de AWS.

### 7.2 Crear la aplicación

Comprobar primero si la aplicación ya existe:

~~~bash
aws amplifygen3 app list
aws amplifygen3 app get --app angelsecundino
~~~

Únicamente si el nombre está libre y se confirmó la cuenta, región y plan apropiados:

~~~bash
aws amplifygen3 create --name angelsecundino
~~~

En despliegues posteriores no se repite la creación de la aplicación. Se reutiliza la que ya existe.

### 7.3 Despliegue de prueba (preview)

~~~bash
cd /home/secu/Desktop/personal_project/my_page
node scripts/build-amplify.mjs
aws amplifygen3 deploy --prebuilt dist
~~~

La opción --prebuilt dist publica los archivos ya preparados, sin subir toda la carpeta local.

El propietario proporcionó esta URL de preview:

[https://preview-b27y--angelsecundino-xeyski.amplify.app/](https://preview-b27y--angelsecundino-xeyski.amplify.app/)

Usar siempre la URL real devuelta por Amplify después de cada despliegue, no una dirección deducida del nombre de la aplicación.

### 7.4 Despliegue definitivo (production)

Después de revisar el contenido de preview y aprobar el paso a producción:

~~~bash
node scripts/build-amplify.mjs
aws amplifygen3 deploy --prebuilt dist -e production
~~~

El argumento -e production selecciona el entorno definitivo. Sin él, el despliegue se realiza en preview.

El dominio personalizado se asoció al entorno de producción, para que el portafolio pueda visitarse desde su dirección definitiva.

## 8. Configuración del dominio en Namecheap

El dominio angelsecundino.me estaba registrado en Namecheap. No se transfirió a AWS; se eligió conservar el proveedor DNS y configurar manualmente los registros requeridos por Amplify.

### 8.1 Agregar el dominio a Amplify

Tras completar el despliegue de producción:

~~~bash
aws amplifygen3 domain add angelsecundino.me -e production --dns-type manual
aws amplifygen3 domain get angelsecundino.me
~~~

El modo manual permite que los registros DNS permanezcan administrados externamente. Amplify devuelve los registros necesarios para comprobar el control del dominio, dirigir el tráfico al sitio y gestionar HTTPS.

### 8.2 Configuración de registros DNS

En Namecheap se siguió esta ruta:

**Domain List → Manage → Advanced DNS → Host Records → Add New Record**

Esta sección está disponible cuando el dominio utiliza DNS administrado por Namecheap. Si el dominio usa nameservers de otro proveedor, los cambios deben realizarse en ese proveedor.

Se configuraron los siguientes registros:

| Tipo | Host en Namecheap | Valor | Función |
|---|---|---|---|
| CNAME | Host de validación con prefijo _ab39... | Destino entregado por ACM, terminado en .acm-validations.aws. | Validación del certificado TLS |
| TXT | _amplify-challenge | amplify-domain-verification=... | Prueba de control del dominio |
| A | @ | 3.173.22.236 | Dirigir el dominio principal a Amplify |

El TTL se dejó en **Automatic**. El símbolo @ representa al dominio raíz, angelsecundino.me. Los hosts de subdominios se escriben sin repetir el dominio.

Los valores completos de validación se obtienen del resultado de AWS. No se incluyen aquí para evitar reutilizar desafíos de otra configuración. La dirección IP registrada corresponde al despliegue realizado y no debe tratarse como IP universal de Amplify.

### 8.3 Migración desde GitHub Pages

Se encontraron cuatro registros A antiguos en el host @ que apuntaban al servicio de GitHub Pages:

~~~text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
~~~

Se indicó retirar exactamente esos cuatro registros y conservar el nuevo registro A de Amplify y los registros de validación. Dejar todos los registros A simultáneamente podía provocar que parte del tráfico siguiera llegando al hosting anterior.

Cambiar esos registros DNS no elimina el repositorio de GitHub.

No se deben eliminar registros MX, verificaciones de otros proveedores ni otros servicios DNS sin revisar qué función desempeñan.

### 8.4 Verificar la activación y HTTPS

~~~bash
aws amplifygen3 domain verify angelsecundino.me --watch --timeout 10m
aws amplifygen3 domain get angelsecundino.me
~~~

El estado **active** indica que el dominio está listo para servir tráfico. La propagación del DNS y la validación del certificado pueden tardar varios minutos o más.

Se pueden utilizar las siguientes comprobaciones desde Linux:

~~~bash
dig +short angelsecundino.me A
dig +short _amplify-challenge.angelsecundino.me TXT
curl -I https://angelsecundino.me/
~~~

La consulta A debe devolver el destino actual indicado por Amplify, sin las IP del hosting anterior. HTTPS debe responder con un certificado válido para el dominio. El propietario confirmó que la configuración quedó lista.

Amplify administra la emisión y renovación de su certificado. Conservar los registros que requiere para la validación.

### 8.5 Subdominio www (opcional)

Había un CNAME de www hacia angelsecundino.me en Namecheap. Sin embargo, esto no garantiza por sí solo que www esté asociado a Amplify ni que su certificado HTTPS sea válido.

Si se desea redirigir www al dominio principal, después de confirmar que el apex esté activo:

~~~bash
aws amplifygen3 domain add www.angelsecundino.me --app angelsecundino --redirect-to angelsecundino.me --dns-type manual
aws amplifygen3 domain verify www.angelsecundino.me --watch --timeout 10m
~~~

Agregar los registros DNS adicionales exactamente como los indique AWS. La activación independiente de www no quedó confirmada durante el proceso documentado.

## 9. Actualizaciones y control de versiones

### 9.1 Actualizar el sitio manualmente

1. Modificar los archivos originales, no directamente los archivos de dist/.
2. Agregar las imágenes o recursos aprobados que sean necesarios.
3. Si se incorporan nuevos archivos públicos, actualizar la lista del script de build y .amplifyignore.
4. Generar los archivos.
5. Desplegar y revisar en preview.
6. Después de aprobar la versión, desplegar en producción.

~~~bash
cd /home/secu/Desktop/personal_project/my_page
node scripts/build-amplify.mjs
aws amplifygen3 deploy --prebuilt dist

# Solo después de la revisión y aprobación:
aws amplifygen3 deploy --prebuilt dist -e production
~~~

El dominio está asociado al entorno de producción. Por tanto, no es necesario volver a modificar los registros DNS con cada actualización del portafolio.

### 9.2 Guardar los cambios en GitHub

El repositorio local está conectado a https://github.com/Elsecu/angelsecundino.me.git con rama main. Antes de guardar cambios, comprobar:

~~~bash
git rev-parse --show-toplevel
git status --short
git diff
~~~

Ejemplo para guardar la configuración y documentación de Amplify:

~~~bash
git add amplify.jsonc .amplifyignore .gitignore scripts/build-amplify.mjs README.md DOCUMENTACION.md
git diff --cached
git commit -m "Document AWS Amplify deployment and Namecheap DNS"
git push origin main
~~~

Revisar el diff de staging completo antes del commit; puede contener cambios agregados previamente. El propietario controla los commits y pushes. No agregar documentos privados, credenciales ni la carpeta generada dist/.

### 9.3 Despliegue automático con GitHub (opcional)

La conexión automática entre Amplify y GitHub no fue confirmada. Para habilitarla posteriormente:

1. Asegurar que GitHub contenga la configuración y el script de build.
2. Comprobar que no exista otra aplicación de Amplify que ya publique ese repositorio y rama.
3. Conectar la aplicación existente, en lugar de crear una adicional.
4. Si aparece un enlace de autorización, conceder acceso únicamente al repositorio necesario.
5. Confirmar la configuración de las ramas y disparadores.

~~~bash
aws amplifygen3 app list
aws amplifygen3 app get --app angelsecundino
aws amplifygen3 app edit --app angelsecundino --git . --git-branch main
aws amplifygen3 app get --app angelsecundino
~~~

La configuración inicial de la integración asocia producción con los pushes a main, mientras que otras ramas sirven para preview según los disparadores de cada entorno. Activarla únicamente cuando se acepte que los futuros pushes a main puedan publicar automáticamente cambios en producción.

Flujo de CI/CD recomendado:

~~~mermaid
flowchart LR
    A["Cambios locales"] --> B["Build y pruebas"]
    B --> C["Rama de trabajo / preview"]
    C --> D["Revisión y aprobación"]
    D --> E["Rama main"]
    E --> F["Amplify production"]
    F --> G["angelsecundino.me"]
~~~

Sin la integración automática, un push a GitHub por sí solo no actualiza el sitio; debe realizarse un despliegue explícito.

## 10. Seguridad y mantenimiento

### 10.1 Buenas prácticas

- Utilizar una identidad de AWS autorizada con los permisos necesarios.
- No incluir access keys, claves privadas, tokens de sesión ni credenciales en el código.
- Revisar las capturas, los CV y otros documentos antes de agregarlos a archivos públicos.
- No guardar secretos en HTML, CSS o JavaScript: el navegador descarga esos archivos.
- Mantener la lista permitida de publicación y revisar cualquier recurso nuevo.
- Conservar los registros DNS necesarios para la emisión y renovación del certificado.
- Revisar el plan de Amplify, sus cuotas y los precios vigentes en AWS. No se verificó independientemente el plan específico de la cuenta ni los cargos efectivos.

### 10.2 Solución de problemas

| Problema | Acción |
|---|---|
| AWS CLI no se conecta | Revisar conectividad, autenticación, cuenta y región desde la terminal local |
| No aparece la aplicación | Comprobar cuenta y región antes de crear una nueva |
| No carga una portada | Revisar nombre, mayúsculas/minúsculas y lista permitida |
| El build rechaza archivos inesperados | Revisar y mover los archivos no autorizados fuera de dist/ |
| Se ve una versión anterior | Comprobar el despliegue activo y recargar sin caché |
| El dominio no se activa | Revisar A, CNAME, TXT, TTL y el estado de domain get |
| www da error HTTPS | Verificar su asociación y certificado por separado |
| Falla el despliegue | Consultar el log de build, corregir el error y volver a probar |

Comandos de diagnóstico:

~~~bash
aws amplifygen3 app get --app angelsecundino
aws amplifygen3 deployment get --env production
aws amplifygen3 deployment list --env production
aws amplifygen3 domain get angelsecundino.me
~~~

### 10.3 Recuperación de una versión anterior

Si una actualización defectuosa se publicó, consultar primero los despliegues:

~~~bash
aws amplifygen3 deployment list --env production
~~~

Después de identificar la versión y aprobar expresamente la reversión de producción:

~~~bash
aws amplifygen3 rollback --env production
~~~

Amplify vuelve a un despliegue anterior exitoso del mismo entorno. No necesita volver a construirlo ni modificar los DNS. También se debe corregir el código correspondiente en Git para que un despliegue posterior no vuelva a introducir el defecto.

## 11. Estado final

| Elemento | Estado |
|---|---|
| Portafolio estático de seis páginas | Implementado y validado localmente |
| Idiomas, temas, responsive y animaciones | Implementados |
| Seis portadas, visor de imágenes y favicon | Implementados |
| Preparación segura de 15 archivos | Build verificado |
| Aplicación AWS Amplify Gen 3 angelsecundino | Creada por el propietario |
| Entorno preview | URL proporcionada por el propietario |
| Producción y angelsecundino.me | Configuración reportada como completada por el propietario |
| Conexión automática con GitHub | Pendiente de confirmar |
| Subdominio www | Opcional; pendiente de confirmar |
| CV oficiales actualizados | Pendientes de proporcionar y aprobar |
| Verificación remota independiente | No realizada desde el entorno de asistencia debido a restricciones de red |

**Resultado:** el portafolio quedó preparado para su alojamiento estático en AWS Amplify Gen 3, con dominio personalizado en Namecheap, control de versiones en GitHub y un proceso de publicación repetible que limita los archivos públicos.

## 12. Referencias

- [AWS Amplify — Guía de usuario](https://docs.aws.amazon.com/amplify/latest/userguide/)
- [AWS Amplify — Referencia de configuración](https://docs.aws.amazon.com/amplify/latest/userguide/yml-specification-syntax.html)
- [AWS CLI — amplifygen3 deploy](https://docs.aws.amazon.com/cli/latest/reference/amplifygen3/deploy.html)
- [AWS Amplify — Dominios personalizados](https://docs.aws.amazon.com/amplify/latest/userguide/custom-domains.html)
- [AWS Amplify — Verificación del dominio](https://docs.aws.amazon.com/amplify/latest/userguide/customize-your-app-custom-domains-verify.html)
- [Precios de AWS Amplify](https://aws.amazon.com/amplify/pricing/)
- [Namecheap — Configuración de Host Records](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/)
- [Namecheap — Registro A](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/)
- [GitHub Pages — Administración de dominios personalizados](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- Skill AWS Amplify instalada localmente: ~/.agents/skills/aws-amplify/SKILL.md y sus referencias de Gen 3.
