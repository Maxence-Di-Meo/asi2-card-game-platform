package com.chatapp.chatservice.controller;

import com.chatapp.chatservice.entity.Message;
import com.chatapp.chatservice.service.MessageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
//@RequestMapping("/api")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping("/savemessages")
    public ResponseEntity<Void> saveMessages(@RequestBody List<Message> messages) {
        System.out.println("messages: " + messages);
        messageService.saveMessages(messages);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/getmessages")
    public ResponseEntity<List<Message>> getMessages(@RequestParam String msgId) {
        List<Message> messages = messageService.getMessagesByMsgId(msgId);
        if (messages.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(messages);
    }
}