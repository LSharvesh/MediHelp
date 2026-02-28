package com.medihelp.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Document(collection = "requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Request {
    @Id
    private String id;
    
    @DBRef
    private Patient patient;
    
    private RequestType requestType;
    private RequestStatus status;
    
    @DBRef
    private Department currentDepartment;
    
    private LocalDateTime createdTime;
    private LocalDateTime updatedTime;
}
