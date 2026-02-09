# LOGIC LENS: Online Judge & Learning Platform

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Vue.js](https://img.shields.io/badge/vuejs-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

Plataforma de evaluación algorítmica y formación técnica especializada en estructuras de datos y teoría de la computación.

---

## Resumen

Logic Lens es un sistema de alto rendimiento diseñado para el entrenamiento en programación competitiva y desarrollo de lógica algorítmica. El sistema permite la ejecución de código en entornos aislados (Sandboxing), proporcionando retroalimentación inmediata sobre la eficiencia temporal y espacial de las soluciones propuestas.

## Arquitectura del Aprendizaje

El sistema se fundamenta en tres pilares principales:

1.  **Fundamentos Teóricos:** Módulos detallados sobre estructuras de datos, complejidad algorítmica y patrones de diseño.
2.  **Entrenamiento Práctico:** Resolución de desafios clasificados por dificultad y categoría (Greedy, Dynamic Programming, Graph Theory, etc.).
3.  **Análisis de Eficiencia:** Evaluación del código basada en métricas de tiempo ($O(n)$) y uso de memoria.

## Especificaciones del Stack tecnologico usado

La arquitectura está diseñada para garantizar escalabilidad en el backend y seguridad durante la ejecución de código arbitrario.

| Área | Tecnologías | Descripción | Especificaciones |
| :--- | :--- | :--- | :--- |
| **Frontend** | Vue.js, Vite | Interfaz de usuario reactiva | Single Page Application (SPA) |
| **Backend** | Node.js, Express.js | API RESTful y orquestación | Gestión de procesos asíncronos |
| **Base de Datos** | PostgreSQL | Almacenamiento relacional | Esquema normalizado con uso de ENUMs |
| **Seguridad** | JWT, Bcrypt | Autenticación y cifrado | Hashing de grado criptográfico |
| **Motor de Ejecución** | Docker | Entorno de ejecución aislado | Imagen base: `debian:bookworm-slim` |
| **Editor de Código** | Monaco Editor | IDE embebido | Resaltado de sintaxis dinámico |


## Soporte de Lenguajes de Programación

La plataforma permite el aprendizaje y la resolución de desafíos en los siguientes lenguajes:
* **Python** (Interpretado)
* **Java** (Compilado/JDK)
* **C++** (Compilado/G++)
* **JavaScript** (Node.js Runtime)

## Arquitectura de Datos

El diseño de la base de datos se ha centrado en la integridad y la eficiencia:
* **Modelo Relacional:** Estructura estrictamente normalizada para evitar redundancias.
* **Optimización:** Implementación de tipos `ENUM` para la validación de estados y categorías, optimizando el rendimiento frente al uso de restricciones de verificación (`CHECK`) convencionales.
* **Escalabilidad:** Separación clara entre entidades de usuarios, módulos teóricos y registros de envíos (submissions).**

# Guia de instalación y configuración (Para desarrolladores)

### Especificaciones de Hardware
Para garantizar la estabilidad en la ejecución de contenedores y el procesamiento de lenguajes compilados, se sugieren las siguientes especificaciones:

* **Memoria RAM:** 4 GB 
* **Espacio en Disco:** 200 MB para la aplicación (sin incluir imágenes de Docker).
* **Procesador:** Arquitectura x86_64 o ARM64 con soporte para virtualización.
--- 

### Pre-build de instalación
Se necesita que esten instalados previamente los siguientes elementos
- Node.js v18.0 & NPM
- Docker Engine (instalarlo con)
- PostgreSQL 14+
- GIT

### Requisitos del Sistema
Para la correcta inicialización del entorno, es imperativo contar con:
1. **Git:** Para el control de versiones.
2. **Node.js & NPM:** Entorno de ejecución para el servidor y el cliente.
3. **Docker:** Necesario para el levantamiento de los contenedores de ejecución.
---
### Protocolo de Instalación

#### instalación de Linux (Debian/Ubuntu)
1. Preparación del sistema
```bash
sudo apt update && sudo apt install git nodejs npm docker.io postgresql
```

2. Configuración de permisos de Docker: Permite que el backend gestione contenedores sin requerir sudo:
```bash
sudo usermod -aG docker $USER
# Cierra la sesion para aplicar cambios
```

#### Instalación de Windows
1. Instala todos los preparadores del sistema
   - [Git para Windows](https://git-scm.com/install/windows)
   - [Docker Desktop](https://www.docker.com/products/docker-desktop/) (si no tienes WSL2, instalalo junto con docker )
   - [PostgreSQL](https://www.postgresql.org/download/windows/)
   - [Node.js](https://nodejs.org/)

2. Configuración de Docker:

    Abre Docker Desktop y asegúrate de que esté iniciado antes de correr el backend. En la terminal (PowerShell o CMD), verifica con: docker --version.

3. Variables de Entorno:

    Asegúrate de agregar los ejecutables a las variables de entorno (PATH) durante la instalación (los instaladores de Node y Git suelen preguntar esto).
---
### Post-build de instalación

Al tener ya configurado todo lo necesario en su sistema operativo, se procederá a la instalación del código fuente:
1. **Clonar e instalar dependencias**
```bash
git clone https://github.com/usuario/logic-lens.git
cd logic-lens
npm install
```
2. Construcción del Motor de Ejecución

>Este paso es crítico. Debe construir la imagen de Docker que actuará como Sandbox para los desafíos:
```bash
docker build -t logiclens-runner .
```
3. Configuración de Datos y Entorno

   Cree un archivo .env basado en el archivo de ejemplo y configure sus credenciales de PostgreSQL. Asegúrese de que la base de datos esté normalizada y los tipos ENUM estén definidos según el esquema del proyecto.

4. Ejecución en Desarrollo

   Inicie el frontend (Vite) y el backend (Express) simultáneamente en su terminal:
```bash
npm run dev
```
---
# Estructuración del proyecto
El repositorio está organizado en una arquitectura de monorepositorio simplificada, separando claramente las responsabilidades del cliente y el servidor.
```
logic-lens/
├── backend/                # Lógica de negocio y motor de ejecución
│   ├── src/
│   │   ├── controllers/    # Controladores de la API (Auth, Challenges, Submissions)
│   │   ├── middleware/     # Seguridad (JWT) y validaciones
│   │   ├── models/         # Definición de tablas y esquemas de PostgreSQL
│   │   ├── routes/         # Definición de endpoints RESTful
│   │   └── services/       # Orquestación de Docker y lógica del Grader
│   ├── temp/               # Carpeta para guardar los archivos a utilizar en el docker
│   ├── docker/             # Dockerfiles y scripts para el entorno Debian
│   └── .env.example        # Plantilla de variables de entorno del servidor
│
├── frontend/               # Interfaz de usuario (Vue.js + Vite)
│   ├── src/
│   │   ├── assets/         # Recursos estáticos (Imágenes, estilos globales)
│   │   ├── components/     # Componentes reutilizables de Vue
│   │   ├── views/          # Páginas principales de la plataforma
│   │   ├── store/          # Gestión de estado 
│   │   └── utils/          # Funciones auxiliares y configuración de Axios
│   └── vite.config.js      # Configuración del empaquetador Vite
│
└── README.md               # Documentación principal del sistema
└── .env                    # Configuraciones de Entorno del sistema 
```

## Flujo de Trabajo del Sistema (Data Flow)

El siguiente esquema describe el ciclo de vida de una petición desde la edición del código hasta la obtención de resultados de rendimiento:



1.  **Captura:** El código es capturado por el **Monaco Editor** y enviado vía API REST.
2.  **Preparación:** El backend genera un volumen temporal en `backend/temp/`.
3.  **Aislamiento:** Se instancia un contenedor efímero con `logiclens-runner`.
4.  **Evaluación:** Se ejecutan los test cases y se miden los límites de tiempo y memoria.
5.  **Respuesta:** El contenedor se destruye y los resultados se retornan al cliente.

---

## Autoría y Contribuciones

Actualmente, **Logic Lens** es un proyecto desarrollado íntegramente por:

* **Hermes** - *Desarrollador Principal* - [Github profile](https://github.com/GreyGerm)

Si deseas colaborar, puedes abrir un *Issue* para discutir nuevas funcionalidades o enviar un *Pull Request* siguiendo los estándares de codificación definidos en el proyecto.

## Contacto

Si tienes preguntas técnicas o sugerencias sobre la plataforma, puedes contactarme a través de:

* **Email:** [hermesugueto@gmail.com]

---
> **Nota:** Este proyecto fue desarrollado con fines educativos para demostrar la implementación de entornos seguros de ejecución de código y la enseñanza de algoritmos.
