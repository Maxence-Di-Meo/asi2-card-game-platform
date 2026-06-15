package CardGeneratorService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin
@RestController
@RequestMapping("/cardgen")
public class CardGenController {

    private final CardGenService cardGenService;

    public CardGenController(CardGenService cardGenService) {
        this.cardGenService=cardGenService;
    }

    @PostMapping("/generate")
    public ResponseEntity<String> generateCard(@RequestBody Map<String, String> body) {
        // Vérification si l'URL est présente dans le corps de la requête
        if (!body.containsKey("imageUrl")) {
            return ResponseEntity.badRequest().body("Missing imageUrl in request body");
        }

        String imageUrl = body.get("imageUrl");
        String response = cardGenService.generateCard(imageUrl);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/receive")
    public ResponseEntity<String> receiveGeneratedCard(@RequestBody String message) {
        System.out.println("CardGenaratorService : Message reçu de SpecPromptService: " + message);

        String extractedCarac = message.split("}")[0] + "}";
        String extractedImageUrl = message.split("Image URL: ")[1];
        System.out.println("extractedCarac : " + extractedCarac);
        System.out.println("extractedImageUrl : " + extractedImageUrl);

        Map<String, Double> properties;
        properties = Arrays.stream(extractedCarac.replace("{", "").replace("}", "").split(","))
                .map(entry -> entry.split("="))
                .collect(Collectors.toMap(
                        entry -> entry[0].trim(),
                        entry -> Double.parseDouble(entry[1].trim())
                ));

        CardGenService.sendGeneratedCaracToMono(properties.toString(), extractedImageUrl);

        return ResponseEntity.ok(properties.toString() + extractedImageUrl);
    }

}
