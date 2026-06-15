package Logger.com;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class MessageController {

    @Autowired
    private MessageSender messageSender;

    @PostMapping("/send")
    public String send(@RequestBody String message) {
        messageSender.sendMessage("MybigQueue", message);
        return "Message sent: " + message;
    }
}