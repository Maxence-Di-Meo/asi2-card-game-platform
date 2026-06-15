package com.cpe.springboot.card.Controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import org.json.JSONObject;

import com.cpe.springboot.card.model.CardDTO;
import com.cpe.springboot.card.model.CardModel;
import com.cpe.springboot.card.model.CardReference;
import com.cpe.springboot.common.tools.DTOMapper;
import com.cpe.springboot.user.model.UserModel;
import org.springframework.web.client.RestTemplate;

@Service
public class CardModelService {
	private final CardModelRepository cardRepository;
	private final CardReferenceService cardRefService;
	private Random rand;

	public CardModelService(CardModelRepository cardRepository,CardReferenceService cardRefService) {
		this.rand=new Random();
		// Dependencies injection by constructor
		this.cardRepository=cardRepository;
		this.cardRefService=cardRefService;
	}
	
	public List<CardModel> getAllCardModel() {
		List<CardModel> cardList = new ArrayList<>();
		cardRepository.findAll().forEach(cardList::add);
		return cardList;
	}

	public CardDTO addCard(CardModel cardModel) {
		CardModel cDb=cardRepository.save(cardModel);
		return DTOMapper.fromCardModelToCardDTO(cDb);
	}

	public void updateCardRef(CardModel cardModel) {
		cardRepository.save(cardModel);

	}
	public CardDTO updateCard(CardModel cardModel) {
		CardModel cDb=cardRepository.save(cardModel);
		return DTOMapper.fromCardModelToCardDTO(cDb);
	}
	public Optional<CardModel> getCard(Integer id) {
		return cardRepository.findById(id);
	}
	
	public void deleteCardModel(Integer id) {
		cardRepository.deleteById(id);
	}
	
	public List<CardModel> getRandCard(int nbr){
		List<CardModel> cardList=new ArrayList<>();
		for(int i=0;i<nbr;i++) {
			CardReference currentCardRef=cardRefService.getRandCardRef();
			CardModel currentCard=new CardModel(currentCardRef);
			currentCard.setAttack(rand.nextFloat()*100);
			currentCard.setDefence(rand.nextFloat()*100);
			currentCard.setEnergy(100);
			currentCard.setHp(rand.nextFloat()*100);
			currentCard.setPrice(currentCard.computePrice());
			//save new card before sending for user creation
			//this.addCard(currentCard);
			cardList.add(currentCard);
		}
		return cardList;
	}

	public String generateCard(String bodyImageUrl) {
		RestTemplate restTemplate = new RestTemplate();
		String url = "http://localhost:8085/cardgen/generate";
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json");
		String requestBody = bodyImageUrl;
		HttpEntity<String> requestEntity = new HttpEntity<>(requestBody, headers);

		ResponseEntity<String> response = restTemplate.postForEntity(url, requestEntity, String.class);
		return response.getBody();
	}


	public List<CardModel> getAllCardToSell(){
		return this.cardRepository.findByUser(null);
	}

	public String receiveGeneratedCard(String body) {
		String[] parts = body.split("\\|");
		String carac = parts[0];
		String imageUrl = parts[1];
		System.out.println("DEBUG Carac raw: " + carac);
		JSONObject caracJson = new JSONObject(carac.replace("=", ":"));
		System.out.println("DEBUG Carac JSON: " + caracJson);

		RestTemplate restTemplate = new RestTemplate();
		String url = "http://tp.cpe.fr:8083/card";
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json");

		JSONObject requestBody = new JSONObject();
		requestBody.put("name", "Test_Card");
		requestBody.put("description", "string");
		requestBody.put("family", "string");
		requestBody.put("affinity", "string");
		requestBody.put("imgUrl", imageUrl);
		requestBody.put("smallImgUrl", imageUrl);
		requestBody.put("id", 0);
		requestBody.put("energy", caracJson.getFloat("ENERGY"));
		requestBody.put("hp", caracJson.getFloat("HP"));
		requestBody.put("defence", caracJson.getFloat("DEFENSE"));
		requestBody.put("attack", caracJson.getFloat("ATTACK"));
		requestBody.put("price", 0);
		requestBody.put("userId", 0);

		HttpEntity<String> requestEntity = new HttpEntity<>(requestBody.toString(), headers);
		ResponseEntity<String> response = restTemplate.postForEntity(url, requestEntity, String.class);
		System.out.println("Card sent to Database");
		return response.getBody();
	}

//	public String receiveGeneratedCard(String carac) {
//		System.out.println("Carac received: "+carac);
//		return carac;
//	}
}

