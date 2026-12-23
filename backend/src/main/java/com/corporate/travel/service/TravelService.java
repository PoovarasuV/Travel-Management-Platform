package com.corporate.travel.service;

import com.corporate.travel.model.TravelRequest;
import com.corporate.travel.repository.TravelRequestRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

@Service
public class TravelService implements WebMvcConfigurer {
    private final TravelRequestRepository travelRequestRepository;
    private final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";

    public TravelService(TravelRequestRepository travelRequestRepository) {
        this.travelRequestRepository = travelRequestRepository;
        File directory = new File(UPLOAD_DIR);
        if (!directory.exists()) {
            directory.mkdirs();
        }
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:" + UPLOAD_DIR);
    }

    public List<TravelRequest> getAllRequests() {
        return travelRequestRepository.findAll();
    }

    public TravelRequest createRequest(TravelRequest request) {
        request.setStatus("PENDING");
        request.setExpenseStatus("PENDING");
        request.setReimbursementStatus("PENDING");
        return travelRequestRepository.save(request);
    }

    public TravelRequest updateStatus(Long id, String status, String comments) {
        TravelRequest request = travelRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        request.setStatus(status);
        if (comments != null) {
            request.setManagerComments(comments);
        }
        return travelRequestRepository.save(request);
    }

    public TravelRequest submitExpenseWithFiles(Long id, Double actualExpense, List<MultipartFile> files, String employeeComments) {
        TravelRequest request = travelRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        
        List<String> fileNames = new ArrayList<>();
        if (files != null && !files.isEmpty()) {
            for (MultipartFile file : files) {
                try {
                    String fileName = file.getOriginalFilename();
                    Path filePath = Paths.get(UPLOAD_DIR + fileName);
                    Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
                    fileNames.add(fileName);
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        }

        request.setActualExpense(actualExpense);
        request.setUploadedReceipts(fileNames.isEmpty() ? "No files attached" : String.join(", ", fileNames));
        request.setEmployeeExpenseComments(employeeComments);
        request.setExpenseStatus("PENDING");
        return travelRequestRepository.save(request);
    }

    public TravelRequest updateFinance(Long id, String expenseStatus, String reimbursementStatus) {
        TravelRequest request = travelRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
        request.setExpenseStatus(expenseStatus);
        request.setReimbursementStatus(reimbursementStatus);
        return travelRequestRepository.save(request);
    }
}