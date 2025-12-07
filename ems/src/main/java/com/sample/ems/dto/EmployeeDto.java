package com.sample.ems.dto;


import lombok.*;
import lombok.experimental.FieldDefaults;

@FieldDefaults(level= AccessLevel.PRIVATE)
@Getter
@Setter
@Data
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeDto {

    Long id;
    String firstName;
    String lastName;
    String email;


}
