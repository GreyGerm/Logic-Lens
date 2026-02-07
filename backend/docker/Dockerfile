# Imagen base del contenedor
# Se usa Debian Bookworm Slim por su estabilidad y su bajo tamaño (30MB)
# haciendo que la creacion de contenedores sea mucho mas rapida
FROM debian:bookworm-slim

# Instalacion y dependencias de la imagen Debian
# Se utiliza un solo comando RUN para minimizar las capas de la imagen.

# apt-get update para actualizar el sistema y apt-get install para instalar los paquetes
RUN apt-get update && apt-get install -y \
    #
    curl \
    # Compilador g++ y herramientas de c++
    build-essential \
    # Java development Kit
    default-jdk \
    # Intérprete de Python
    python3 \
    # Medicion de recursos
    time \
    nlohmann-json3-dev \
    # Instalación de Node.js v20 (LTS)
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    # Limpieza de cache para liberar memoria de la imagen
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Seguridad y permisos
# agregamos un usuario "runner" sin privilegios de administrador 
RUN useradd -m runner

# Directorio de trabajo en el HOME del usuario runner
WORKDIR /home/runner

# Cambiamos el usuario a root a runner
USER runner

# Metadatos de la imagen
LABEL maintainer="Hermes <hermesugueto@gmail.com>"
LABEL description="Sandbox de ejecución de codigo para Logic Lens"