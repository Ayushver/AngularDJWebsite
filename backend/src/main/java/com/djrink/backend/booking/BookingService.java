package com.djrink.backend.booking;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public Booking createBooking(BookingRequest request) {
        Booking booking = new Booking(
                request.name().trim(),
                request.venue().trim(),
                request.city().trim(),
                request.date(),
                request.eventType().trim(),
                clean(request.setLength()),
                clean(request.budget()),
                request.phone().trim(),
                clean(request.notes())
        );
        return bookingRepository.save(booking);
    }

    private String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
