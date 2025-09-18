package com.url.url_compressor.models;

import lombok.Data;
import javax.persistence.*;


@Entity
@Data
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue
    private Long id;
    private String email;
    private String username;
    private String password;
    private String role = "ROLE_USER";
}
