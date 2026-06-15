# Étape 1: Utiliser une image Maven pour la construction du projet
FROM maven:3.9.9-eclipse-temurin-17 AS build

# Étape 2: Définir le répertoire de travail pour la construction
WORKDIR /app

# Étape 3: Copier le fichier pom.xml dans le répertoire de travail
COPY pom.xml .

# Étape 4: Copier le fichier JAR de la dépendance dans le conteneur
COPY libs/colorToproperties-1.1.2.jar /app/colorToproperties-1.1.2.jar

# Étape 5: Installer la dépendance dans le dépôt local Maven
RUN mvn install:install-file -Dfile=/app/colorToproperties-1.1.2.jar -DgroupId=de.androidpit -DartifactId=colorToproperties -Dversion=1.1.2 -Dpackaging=jar

# Étape 6: Télécharger les dépendances Maven
RUN mvn dependency:resolve

# Étape 7: Copier le code source dans le conteneur
COPY src /app/src

# Étape 8: Construire le projet Maven (générer le JAR)
RUN mvn clean package -DskipTests

# Étape 9: Utiliser une image Java pour l'exécution de l'application
FROM openjdk:17-jdk-slim

# Étape 10: Définir le répertoire de travail pour l'exécution
WORKDIR /app

# Étape 11: Copier le fichier JAR généré depuis l'étape de build
COPY --from=build /app/target/SpecPromptService-0.0.1-SNAPSHOT.jar /app/com.jar

# Étape 12: Exposer le port sur lequel l'application va écouter
EXPOSE 8084

# Étape 13: Lancer l'application avec Java
ENTRYPOINT ["java", "-jar", "/app/com.jar"]