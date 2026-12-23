package com.corporate.travel.model;

import jakarta.persistence.*;

@Entity
@Table(name = "travel_requests")
public class TravelRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String employeeName;
    private String destination;
    private String purpose;
    private String startDate;
    private String endDate;
    private Double estimatedBudget;
    
    // Statuses
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED
    
    // Expense & Reimbursement Lifecycle
    private Double actualExpense;
    private String expenseStatus = "PENDING"; // PENDING, VERIFIED, REJECTED
    private String reimbursementStatus = "PENDING"; // PENDING, PROCESSING, PAID
    private String managerComments;
    
    // New fields for multiple bills and employee notes
    @Column(length = 1000)
    private String uploadedReceipts; // comma-separated filenames
    @Column(length = 1000)
    private String employeeExpenseComments;

    public TravelRequest() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public String getPurpose() { return purpose; }
    public void setPurpose(String purpose) { this.purpose = purpose; }
    public String getStartDate() { return startDate; }
    public void setStartDate(String startDate) { this.startDate = startDate; }
    public String getEndDate() { return endDate; }
    public void setEndDate(String endDate) { this.endDate = endDate; }
    public Double getEstimatedBudget() { return estimatedBudget; }
    public void setEstimatedBudget(Double estimatedBudget) { this.estimatedBudget = estimatedBudget; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Double getActualExpense() { return actualExpense; }
    public void setActualExpense(Double actualExpense) { this.actualExpense = actualExpense; }
    public String getExpenseStatus() { return expenseStatus; }
    public void setExpenseStatus(String expenseStatus) { this.expenseStatus = expenseStatus; }
    public String getReimbursementStatus() { return reimbursementStatus; }
    public void setReimbursementStatus(String reimbursementStatus) { this.reimbursementStatus = reimbursementStatus; }
    public String getManagerComments() { return managerComments; }
    public void setManagerComments(String managerComments) { this.managerComments = managerComments; }
    public String getUploadedReceipts() { return uploadedReceipts; }
    public void setUploadedReceipts(String uploadedReceipts) { this.uploadedReceipts = uploadedReceipts; }
    public String getEmployeeExpenseComments() { return employeeExpenseComments; }
    public void setEmployeeExpenseComments(String employeeExpenseComments) { this.employeeExpenseComments = employeeExpenseComments; }
}