package com.kenza.hr.service;

import com.kenza.hr.model.Employee;
import com.kenza.hr.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service @RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository repo;

    public Employee create(Employee e) { return repo.save(e); }
    public List<Employee> getAll(String dept, String search, String status) {
        if (search != null) return repo.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(search, search);
        if (dept != null) return repo.findByDepartment(dept);
        if (status != null) return repo.findByStatus(Employee.EmployeeStatus.valueOf(status.toUpperCase()));
        return repo.findAll();
    }
    public Employee getById(Long id) { return repo.findById(id).orElseThrow(() -> new RuntimeException("Not found: " + id)); }
    public Employee update(Long id, Employee data) {
        Employee e = getById(id);
        if (data.getFirstName() != null) e.setFirstName(data.getFirstName());
        if (data.getLastName() != null) e.setLastName(data.getLastName());
        if (data.getDepartment() != null) e.setDepartment(data.getDepartment());
        if (data.getPosition() != null) e.setPosition(data.getPosition());
        if (data.getSalary() != null) e.setSalary(data.getSalary());
        if (data.getStatus() != null) e.setStatus(data.getStatus());
        return repo.save(e);
    }
    public void delete(Long id) { repo.deleteById(id); }

    public Map<String, Object> getStats() {
        long total = repo.count();
        long active = repo.findByStatus(Employee.EmployeeStatus.ACTIVE).size();
        List<Map<String,Object>> deptStats = repo.getDeptStats().stream().map(row ->
            Map.of("department", row[0], "count", row[1], "avgSalary", Math.round((Double)row[2]))
        ).collect(Collectors.toList());
        double avgSalary = repo.findAll().stream().filter(e -> e.getSalary() != null).mapToDouble(Employee::getSalary).average().orElse(0);
        return Map.of("total", total, "active", active, "onLeave", total - active, "avgSalary", Math.round(avgSalary), "byDepartment", deptStats);
    }
}
