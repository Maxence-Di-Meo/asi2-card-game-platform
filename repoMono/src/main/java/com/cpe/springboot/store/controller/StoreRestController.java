package com.cpe.springboot.store.controller;

import com.cpe.springboot.card.model.CardDTO;
import com.cpe.springboot.store.model.StoreOrder;
import com.cpe.springboot.store.model.StoreTransaction;
import com.cpe.springboot.store.controller.StoreService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping(value="/store")
public class StoreRestController {

	private final StoreService storeService;
	private final RestTemplate restTemplate;

	@Autowired
	public StoreRestController(StoreService storeService, RestTemplate restTemplate) {
		this.storeService = storeService;
		this.restTemplate = restTemplate;
	}

	@RequestMapping(method = RequestMethod.POST, value = "/buy")
	private boolean buyCards(@RequestBody StoreOrder order) {
		// Create headers
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json");

		// Create request body
		String requestBody = String.format("{\"user_id\": %d, \"card_id\": %d}", order.getUser_id(), order.getCard_id());

		// Create HttpEntity
		HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);

		// Send POST request
		ResponseEntity<Boolean> response = restTemplate.exchange(
				"http://tp.cpe.fr:8083/store/buy",
				HttpMethod.POST,
				entity,
				Boolean.class
		);

		// Return the response from the external service
		return response.getBody() != null && response.getBody();
	}

	@RequestMapping(method = RequestMethod.POST, value = "/buy/btob")
	private boolean buyCardBtoB(@RequestBody StoreOrder order) {
		return storeService.buyCardBtob(order.getUser_id(), order.getCard_id(), order.getStore_id());
	}

	@RequestMapping(method = RequestMethod.POST, value = "/sell")
	private boolean sellCard(@RequestBody StoreOrder order) {
		// Create headers
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json");

		// Create request body
		String requestBody = String.format("{\"user_id\": %d, \"card_id\": %d}", order.getUser_id(), order.getCard_id());

		// Create HttpEntity
		HttpEntity<String> entity = new HttpEntity<>(requestBody, headers);

		// Send POST request
		ResponseEntity<Boolean> response = restTemplate.exchange(
				"http://tp.cpe.fr:8083/store/sell",
				HttpMethod.POST,
				entity,
				Boolean.class
		);

		// Return the response from the external service
		return response.getBody() != null && response.getBody();
	}

	@RequestMapping(method = RequestMethod.GET, value = "/transaction")
	private List<StoreTransaction> getTransaction() {
		return storeService.getAllTransactions();
	}

	@RequestMapping(method = RequestMethod.GET, value = "/cards_to_sell")
	private List<CardDTO> getCardsToSell() {
		return storeService.listCardToSell();
	}

	@RequestMapping(method = RequestMethod.GET, value = "/cards_to_sell/btob")
	private List<CardDTO> getCardsToSellBToB() {
		return storeService.listCardToSellBtob();
	}
}