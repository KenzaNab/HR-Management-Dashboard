package com.kenza.hr.config;
import com.kenza.hr.model.Employee;
import com.kenza.hr.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration @RequiredArgsConstructor
public class DataLoader {
    private final EmployeeRepository repo;

    @Bean
    public CommandLineRunner loadData() {
        return args -> {
            if (repo.count() > 0) return;
            String[][] data = {
                {"Alice","Schmidt","alice.schmidt@company.de","Engineering","Senior Developer","85000","2021-03-15"},
                {"Bob","Müller","bob.mueller@company.de","Engineering","Backend Developer","72000","2022-06-01"},
                {"Carol","Weber","carol.weber@company.de","Marketing","Marketing Manager","68000","2020-11-10"},
                {"David","Fischer","david.fischer@company.de","HR","HR Specialist","58000","2023-01-20"},
                {"Emma","Koch","emma.koch@company.de","Finance","Financial Analyst","75000","2021-08-05"},
                {"Frank","Wagner","frank.wagner@company.de","Engineering","Frontend Developer","70000","2022-09-15"},
                {"Grace","Bauer","grace.bauer@company.de","Marketing","Content Creator","55000","2023-04-01"},
                {"Henry","Richter","henry.richter@company.de","Management","Product Manager","92000","2019-07-20"},
            };
            for (String[] d : data) {
                repo.save(Employee.builder()
                    .firstName(d[0]).lastName(d[1]).email(d[2])
                    .department(d[3]).position(d[4])
                    .salary(Double.parseDouble(d[5]))
                    .hireDate(LocalDate.parse(d[6]))
                    .build());
            }
        };
    }
}
