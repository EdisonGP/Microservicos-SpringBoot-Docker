package com.liga.soccer.match_service.service;

import com.liga.soccer.match_service.model.Referee;
import com.liga.soccer.match_service.repository.RefereeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RefereeService {

    @Autowired
    private RefereeRepository refereeRepository;

    public Referee registerReferee(Referee referee) {
        return refereeRepository.save(referee);
    }

    public List<Referee> getAllReferees() {
        return refereeRepository.findAll();
    }

    public Referee getRefereeById(Long id) {
        return refereeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Referee not found with id: " + id));
    }

    public Referee updateReferee(Long id, Referee refereeDetails) {
        Referee referee = getRefereeById(id);
        referee.setName(refereeDetails.getName());
        referee.setLicenseNumber(refereeDetails.getLicenseNumber());
        referee.setActive(refereeDetails.getActive());
        return refereeRepository.save(referee);
    }

    public void deleteReferee(Long id) {
        refereeRepository.deleteById(id);
    }
}
