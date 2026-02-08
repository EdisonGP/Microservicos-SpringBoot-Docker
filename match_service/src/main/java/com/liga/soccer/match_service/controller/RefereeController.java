package com.liga.soccer.match_service.controller;

import com.liga.soccer.match_service.model.Referee;
import com.liga.soccer.match_service.service.RefereeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/referees")
public class RefereeController {

    @Autowired
    private RefereeService refereeService;

    @PostMapping
    public Referee createReferee(@RequestBody Referee referee) {
        return refereeService.registerReferee(referee);
    }

    @GetMapping
    public List<Referee> getAllReferees() {
        return refereeService.getAllReferees();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Referee> getRefereeById(@PathVariable Long id) {
        return ResponseEntity.ok(refereeService.getRefereeById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Referee> updateReferee(@PathVariable Long id, @RequestBody Referee referee) {
        return ResponseEntity.ok(refereeService.updateReferee(id, referee));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReferee(@PathVariable Long id) {
        refereeService.deleteReferee(id);
        return ResponseEntity.ok().build();
    }
}
