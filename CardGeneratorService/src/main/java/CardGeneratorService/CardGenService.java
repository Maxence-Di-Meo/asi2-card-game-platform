package CardGeneratorService;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class CardGenService {

    public String generateCard(String imageUrl) {
        RestTemplate restTemplate = new RestTemplate();
        String url = "http://localhost:8084/api/card/generate";
        String requestBody = "{\n" +
                " \"imageUrl\": \"" + imageUrl + "\",\n" +
                " \"valueToDispatch\": 100,\n" +
                " \"nbOfColors\": 4,\n" +
                " \"randPart\": 0.3,\n" +
                " \"someFlag\": true\n" +
                "}";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Content-Type", "application/json");
        HttpEntity<String> request = new HttpEntity<>(requestBody, headers);
        ResponseEntity<String> response = restTemplate.postForEntity(url, request, String.class);

        return response.getBody();
    }

    public static void sendGeneratedCaracToMono(String carac, String imageUrl) {
        String url = "http://localhost:8086/card/carac/receive";
        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.set("Content-Type", "application/json");
        String body = carac + "|" + imageUrl;
        HttpEntity<String> request = new HttpEntity<>(body, headers);

        restTemplate.postForEntity(url, request, String.class);
        System.out.println("Caractéristiques générées envoyées au service monolithique: " + body);

    }

}
