package com.kenza.hr.controller;

import com.kenza.hr.model.Employee;
import com.kenza.hr.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController @RequestMapping("/api/employees") @RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {
    private final EmployeeService service;

    @PostMapping public ResponseEntity<Employee> create(@RequestBody Employee e) { return ResponseEntity.status(201).body(service.create(e)); }
    @GetMapping public ResponseEntity<List<Employee>> getAll(@RequestParam(required=false) String dept, @RequestParam(required=false) String search, @RequestParam(required=false) String status) { return ResponseEntity.ok(service.getAll(dept, search, status)); }
    @GetMapping("/{id}") public ResponseEntity<Employee> getById(@PathVariable Long id) { return ResponseEntity.ok(service.getById(id)); }
    @PutMapping("/{id}") public ResponseEntity<Employee> update(@PathVariable Long id, @RequestBody Employee e) { return ResponseEntity.ok(service.update(id, e)); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) { service.delete(id); return ResponseEntity.noContent().build(); }
    @GetMapping("/stats") public ResponseEntity<Map<String,Object>> stats() { return ResponseEntity.ok(service.getStats()); }
    @GetMapping("/health") public ResponseEntity<String> health() { return ResponseEntity.ok("HR Dashboard API running"); }
}
