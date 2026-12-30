package com.djrink.backend.booking;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository repository;
    public BookingController(BookingRepository repository){this.repository=repository;}

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String,Object> create(@Valid @RequestBody BookingRequest request){
        Booking booking = repository.save(new Booking(request.name().trim(),request.venue().trim(),request.city().trim(),request.date(),request.eventType(),request.setLength(),request.budget(),request.phone().trim(),request.notes()));
        return Map.of("message","Booking inquiry received","id",booking.getId(),"status",booking.getStatus());
    }
}
