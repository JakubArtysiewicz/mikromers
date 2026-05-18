FROM gradle:8.7-jdk21 AS build

WORKDIR /mikromers

# kopiuj cały projekt
COPY .. .

# prawa do gradlew
RUN chmod +x gradlew

# build
RUN ./gradlew bootJar --no-daemon

FROM eclipse-temurin:21-jre

WORKDIR /mikromers

COPY --from=build /mikromers/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]