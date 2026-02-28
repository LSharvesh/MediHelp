package com.example.MediHelp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@ComponentScan(basePackages = {"com.medihelp", "com.example.MediHelp"})
@EnableMongoRepositories(basePackages = {"com.medihelp.repository", "com.example.MediHelp.repository"})
public class MediHelpApplication {

	public static void main(String[] args) {
		SpringApplication.run(MediHelpApplication.class, args);
	}

}
