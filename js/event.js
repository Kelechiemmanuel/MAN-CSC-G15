        // Toggle event details with smooth animation
        function toggleDetails(e) {
            const button = e.target;
            const eventCard = button.closest('.event-card');
            const details = eventCard.querySelector('.event-details');
            const isExpanded = details.classList.contains('expanded');
            
            // Update button text
            button.textContent = isExpanded ? 'View Details' : 'Show Less';
            
            // Toggle expanded class
            details.classList.toggle('expanded');
            eventCard.classList.toggle('expanded');
            
            // Smooth scroll to card if expanding on mobile
            if (!isExpanded && window.innerWidth <= 768) {
                button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
