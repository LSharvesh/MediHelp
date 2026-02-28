package com.medihelp.repository;

import com.medihelp.model.MovementLog;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MovementLogRepository extends MongoRepository<MovementLog, String> {
    List<MovementLog> findByRequestId(String requestId);
}
