package com.liga.core_service.controller;

import com.liga.core_service.model.Referee;
import com.liga.core_service.service.RefereeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/referees")
public class RefereeController {

    @Autowired
    private RefereeService refereeService;

    @GetMapping
    public List<Referee> getAllReferees() {
        return refereeService.getAllReferees();
    }

    @PostMapping
    public Referee createReferee(@RequestBody Referee referee) {
        return refereeService.createReferee(referee);
    }

    @PutMapping("/{id}")
    public Referee updateReferee(@PathVariable Long id, @RequestBody Referee referee) {
        return refereeService.updateReferee(id, referee);
    }

    @DeleteMapping("/{id}")
    public void deleteReferee(@PathVariable Long id) {
        refereeService.deleteReferee(id);
    }
    
    @GetMapping("/{id}")
    public Referee getRefereeById(@PathVariable Long id) {
        return refereeService.getRefereeById(id);
    }
}
