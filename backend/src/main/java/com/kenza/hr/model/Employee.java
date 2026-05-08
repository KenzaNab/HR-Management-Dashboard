package com.kenza.hr.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity @Table(name = "employees")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Employee {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false) private String firstName;
    @Column(nullable = false) private String lastName;
    @Column(unique = true, nullable = false) private String email;
    private String phone;
    @Column(nullable = false) private String department;
    @Column(nullable = false) private String position;
    private Double salary;
    private LocalDate hireDate;
    @Enumerated(EnumType.STRING) private EmployeeStatus status;
    private LocalDateTime createdAt;

    @PrePersist protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) status = EmployeeStatus.ACTIVE;
    }

    public enum EmployeeStatus { ACTIVE, ON_LEAVE, TERMINATED }
}
