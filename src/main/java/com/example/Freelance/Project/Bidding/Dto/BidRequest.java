package com.example.Freelance.Project.Bidding.Dto;

import java.math.BigDecimal;

public class BidRequest {

    private BigDecimal amount;
    private String message;

    // Getters and Setters
    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}