# Imagen base de Node
FROM node:24.5.0

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar package.json y lock file primero para aprovechar la cache
COPY package*.json ./

# Forzar a usar el registry correcto (evita bloqueos de DNS en Docker Desktop)
RUN npm config set registry https://registry.npmjs.org/

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Exponer el puerto de Vite
EXPOSE 5173

# Comando por defecto (modo desarrollo)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]