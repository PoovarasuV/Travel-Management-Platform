package com.corporate.travel.controller;

import com.corporate.travel.model.TravelRequest;
import com.corporate.travel.service.TravelService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/travel-requests")
@CrossOrigin(origins = "*")
public class TravelController {
    private final TravelService travelService;

    public TravelController(TravelService travelService) {
        this.travelService = travelService;
    }

    @GetMapping
    public List<TravelRequest> getAllRequests() {
        return travelService.getAllRequests();
    }

    @PostMapping
    public TravelRequest createRequest(@RequestBody TravelRequest request) {
        return travelService.createRequest(request);
    }

    @PatchMapping("/{id}/status")
    public TravelRequest updateStatus(@PathVariable Long id, @RequestParam String status, @RequestParam(required = false) String comments) {
        return travelService.updateStatus(id, status, comments);
    }

    @PatchMapping("/{id}/expense")
    public TravelRequest submitExpense(
            @PathVariable Long id, 
            @RequestParam("actualExpense") Double actualExpense, 
            @RequestParam("employeeComments") String employeeComments,
            @RequestParam(value = "files", required = false) List<MultipartFile> files) {
        return travelService.submitExpenseWithFiles(id, actualExpense, files, employeeComments);
    }

    @PatchMapping("/{id}/finance")
    public TravelRequest updateFinance(@PathVariable Long id, @RequestParam String expenseStatus, @RequestParam String reimbursementStatus) {
        return travelService.updateFinance(id, expenseStatus, reimbursementStatus);
    }
}