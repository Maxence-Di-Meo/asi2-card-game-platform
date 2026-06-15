package com.chatapp.chatservice.service;

import com.chatapp.chatservice.entity.Message;
import com.chatapp.chatservice.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public void saveMessages(List<Message> messages) {
        messageRepository.saveAll(messages);
    }

    public List<Message> getMessagesBySenderAndReceiver(Integer sender, Integer receiver) {
        return messageRepository.findBySenderAndReceiver(sender, receiver);
    }

    public List<Message> getMessagesByMsgId(String msgId) {
        return messageRepository.findByMsgId(msgId);
    }

    public List<Message> getMessagesBySender(Integer sender) {
        return messageRepository.findBySender(sender);
    }

    public List<Message> getMessagesByReceiver(Integer receiver) {
        return messageRepository.findByReceiver(receiver);
    }
}