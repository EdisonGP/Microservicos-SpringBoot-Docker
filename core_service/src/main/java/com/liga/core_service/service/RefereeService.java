package com.liga.core_service.service;

import com.liga.core_service.model.Referee;
import com.liga.core_service.repository.RefereeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RefereeService {

    @Autowired
    private RefereeRepository refereeRepository;

    public List<Referee> getAllReferees() {
        return refereeRepository.findAll();
    }

    public Referee createReferee(Referee referee) {
        return refereeRepository.save(referee);
    }

    public Referee updateReferee(Long id, Referee refereeDetails) {
        Referee referee = refereeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Referee not found"));
        referee.setName(refereeDetails.getName());
        return refereeRepository.save(referee);
    }

    public void deleteReferee(Long id) {
        refereeRepository.deleteById(id);
    }
    
    public Referee getRefereeById(Long id) {
        return refereeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Referee not found"));
    }
}
