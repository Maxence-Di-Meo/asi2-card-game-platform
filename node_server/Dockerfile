# Étape 1: Utiliser une image Node.js officielle
FROM node:16

# Étape 2: Définir le répertoire de travail pour l'application
WORKDIR /app

# Étape 3: Copier le fichier package.json et package-lock.json dans le répertoire de travail
COPY package.json package-lock.json ./

# Étape 4: Installer les dépendances
RUN npm install

# Étape 5: Copier le code source de l'application dans le conteneur
COPY . .

# Étape 6: Exposer le port sur lequel l'application va écouter
EXPOSE 3000

# Étape 7: Démarrer l'application
CMD ["node", "app/server.js"]