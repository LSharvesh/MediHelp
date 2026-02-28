package com.medihelp.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Document(collection = "movement_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MovementLog {
    @Id
    private String id;
    
    @DBRef
    private Request request;
    
    @DBRef
    private Department fromDepartment;
    
    @DBRef
    private Department toDepartment;
    
    private LocalDateTime movedTime;
}
