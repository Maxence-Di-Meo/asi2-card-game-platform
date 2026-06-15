# Utiliser une image Nginx officielle
FROM nginx:alpine

# Copier les fichiers de configuration Nginx personnalisés
COPY conf/nginx.conf /etc/nginx/nginx.conf

# Copier les fichiers statiques de l'application front-end
#COPY dist /usr/share/nginx/html

# Exposer le port sur lequel Nginx va écouter
EXPOSE 80

# Lancer Nginx
CMD ["nginx", "-g", "daemon off;"]