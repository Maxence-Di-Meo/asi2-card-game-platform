# Étape 1: Utiliser une image Maven pour la construction du projet
FROM maven:3.9.9-eclipse-temurin-17 AS build

# Étape 2: Définir le répertoire de travail pour la construction
WORKDIR /app

# Étape 3: Copier le fichier pom.xml dans le répertoire de travail
COPY pom.xml .

# Étape 4: Télécharger les dépendances Maven
RUN mvn dependency:go-offline

# Étape 5: Copier le code source dans le conteneur
COPY src /app/src

# Étape 6: Construire le projet Maven (générer le JAR)
RUN mvn clean package -DskipTests
# Étape 7: Utiliser une image Java pour l'exécution de l'application
FROM openjdk:17-jdk-slim

# Étape 8: Définir le répertoire de travail pour l'exécution
WORKDIR /app
# Étape 9: Copier le fichier JAR généré depuis l'étape de build
COPY --from=build /app/target/asi2-backendmarket-monolithic-student-0.0.1-SNAPSHOT.jar /app/com.jar

# Étape 10: Exposer le port sur lequel l'application va écouter (8085)
EXPOSE 8086

# Étape 11: Lancer l'application avec Java
ENTRYPOINT ["java", "-jar", "/app/com.jar"]