package cpe.atelier1.SpecPromptService;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.jms.annotation.JmsListener;
import org.springframework.jms.core.JmsTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tp.cpe.ImgToProperties;

import java.io.IOException;
import java.util.Map;

@Service
public class CardService {

    private final JmsTemplate jmsTemplate;

    public CardService(JmsTemplate jmsTemplate) {
        this.jmsTemplate = jmsTemplate;
    }

    // Processus asynchrone pour traiter l'image et envoyer le message
    @Async  // Cette méthode sera exécutée dans un thread séparé
    public void processImageAsync(CardRequest request, String requestId) {
        try {
            // Convertir l'URL de l'image en Base64
            String base64Image = ImageUtils.convertImageToBase64(request.getImageUrl());

            // Appel à la bibliothèque ImgToProperties avec l'image en Base64
            Map<String, Float> result = ImgToProperties.getPropertiesFromImg(base64Image, request.getValueToDispatch(),
                    request.getNbOfColors(), request.getRandPart(), request.isSomeFlag());

            // Créer un message avec les résultats
            String resultMessage = result.toString() + " - Request ID: " + requestId + " - Image URL: " + request.getImageUrl();

            // Envoyer un message à la queue ActiveMQ
            jmsTemplate.convertAndSend("myQueue", resultMessage);

            // Cette ligne de log est envoyée uniquement après l'envoi du message à la queue
            System.out.println("Image processed successfully and message sent to ActiveMQ: - Request ID: " + requestId);

        } catch (IOException e) {
            e.printStackTrace();
            System.out.println("Error processing the image: " + e.getMessage());
        }
    }

    // Méthode d'écoute de la queue ActiveMQ
    @JmsListener(destination = "myQueue")
    public void onMessageReceived(String message) {
        System.out.println("Message reçu de la queue ActiveMQ: " + message);

        String url = "http://localhost:8085/cardgen/receive";
        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.set("Content-Type", "application/json");
        HttpEntity<String> request = new HttpEntity<>(message, headers);

        restTemplate.postForEntity(url, request, String.class);
        System.out.println("Message envoyé au service CardGenerator: " + message);

    }
}
