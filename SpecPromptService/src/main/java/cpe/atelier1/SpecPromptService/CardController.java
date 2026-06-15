package cpe.atelier1.SpecPromptService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
@CrossOrigin
@RestController
@RequestMapping("/api/card")
public class CardController {

    @Autowired
    private CardService cardService;  // Service qui gère l'exécution asynchrone
    private final Map<String, String> processingMap = new ConcurrentHashMap<>();

    // Méthode POST pour traiter les images et envoyer une réponse immédiate
    @PostMapping("/generate")
    public Map<String, String> generateCardProperties(@RequestBody CardRequest request) {
        String requestId = generateUniqueRequestId();  // Génère un identifiant unique pour cette requête
        Map<String, String> response = Map.of(
                "status", "Processing",
                "message", "Your request is being processed",
                "requestId", requestId  // Retourne l'ID unique de la requête
        );

        // Enregistrer la requête en cours dans la Map
        processingMap.put(requestId, "in progress");

        // Appel du service asynchrone pour traiter l'image et envoyer le message
        cardService.processImageAsync(request, requestId);  // Appel au service pour traiter l'image en arrière-plan

        // Réponse immédiate au client après avoir lancé la tâche asynchrone
        System.out.println("Image processed successfully and message sent to ActiveMQ: - Request ID: " + requestId);

        return response;  // Réponse immédiate au client
    }

    // Méthode pour générer un identifiant unique pour chaque requête
    private String generateUniqueRequestId() {
        return "REQ-" + System.currentTimeMillis();  // Utilise l'heure actuelle pour créer un identifiant unique
    }
}
