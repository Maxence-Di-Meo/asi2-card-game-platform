package cpe.atelier1.SpecPromptService;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.jms.annotation.EnableJms;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
@EnableJms
public class SpecPromptServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(SpecPromptServiceApplication.class, args);
	}

}
