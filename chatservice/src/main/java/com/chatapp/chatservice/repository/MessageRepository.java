package com.chatapp.chatservice.repository;

import com.chatapp.chatservice.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findBySenderAndReceiver(Integer sender, Integer receiver);
    List<Message> findBySender(Integer sender);
    List<Message> findByReceiver(Integer receiver);

    List<Message> findByMsgId(String msgId);
}