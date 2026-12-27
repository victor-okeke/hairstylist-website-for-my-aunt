
// NAVBAR FUNCTIONALITY
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById('close-btn')


menuBtn.addEventListener('click', openSidebar);

function openSidebar(event) {
    sidebar.classList.add('active')
    menuBtn.classList.add('hidden')
    closeBtn.classList.remove('hidden')
    sidebar.removeAttribute('inert')
    sidebar.setAttribute('aria-hidden', 'false')
    menuBtn.setAttribute('aria-expanded', 'true')
    closeBtn.focus(); // Move keyboard focus inside the menu for accessibility
}

function closeSidebar(event) {
    sidebar.classList.remove('active')
    menuBtn.classList.remove('hidden')
    closeBtn.classList.add('hidden')
    sidebar.setAttribute('inert', '')
    sidebar.setAttribute('aria-hidden', 'true')
    menuBtn.setAttribute('aria-expanded', 'false')
    menuBtn.focus(); // Return keyboard focus to the menu button for accessibility
}

closeBtn.addEventListener('click', closeSidebar);

// SIDEBAR FUNCTIONALITY

const sidebarLinks = sidebar.querySelectorAll('a');



sidebarLinks.forEach(link => {
    link.addEventListener('click', closeSidebar);
});

// SERVICE SECTION FUNCTIONALITY

const services = [
    {
        alt: "Graduation",
        occasions: "school event hairstyles",
        image: "styles/school-event/graduation-1.jpg"
    },
    {
        alt: "Inter-house sport",
        occasions: "school event hairstyles",
        image: "styles/school-event/inter-house-sport.jpg"
    },
    {
        alt: "Cultural day",
        occasions: "school event hairstyles",
        image: "styles/school-event/cultural-day.jpg"
    },
    {
        alt: "School christmas party",
        occasions: "school event hairstyles",
        image: "styles/school-event/school-christmas-party.jpg"
    },
    {
        alt: "School fun day hairstyle",
        occasions: "school event hairstyles",
        image: "styles/school-event/school-fun-day.jpg"
    },
    //2
    {
        alt: "Easter",
        occasions: "Holiday/Seasonal hairstyles",
        image: "styles/holiday/easter.jpg"
    },
    {
        alt: "Summer Vacation",
        occasions: "Holiday/Seasonal hairstyles",
        image: "styles/holiday/summer-vacation.jpg"
    },
    {
        alt: "Christmas holiday",
        occasions: "Holiday/Seasonal hairstyles",
        image: "styles/holiday/christmas-holiday-1.jpg"
    },
    {
        alt: "Christmas holiday",
        occasions: "Holiday/Seasonal hairstyles",
        image: "styles/holiday/christmas-holiday-2.jpg"
    },
    {
        alt: "Holiday vacation",
        occasions: "Holiday/Seasonal hairstyles",
        image: "styles/holiday/holiday-vacation.jpg"
    },
    //3
    {
        alt: "Birthday shoot",
        occasions: "Special occasion hairstyles",
        image: "styles/special-occasion/birthday-shoot.jpg"
    },
    {
        alt: "Birthday party",
        occasions: "Special occasion hairstyles",
        image: "styles/special-occasion/birthday-party.jpg"
    },
    {
        alt: "Bridal hairstyle",
        occasions: "Special occasion hairstyles",
        image: ""
    },
    {
        alt: "Wedding guest",
        occasions: "Special occasion hairstyles",
        image: "styles/special-occasion/wedding-guest.jpg"
    },
    //4
    {
        alt: "Natural hairstyle with accessories",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/Casual/natural-hairstyle-with-accessories.webp"
    },
    {
        alt: "Natural hairstyle without accessories",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/Casual/natural-hairstyle-without-accessories.webp"
    },
    {
        alt: "Simple cornrows/twist",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/Casual/simple-cornrows.webp"
    },
    {
        alt: "Protective Styles With Bead",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/Casual/protective-style-with-beads.jpg"
    },
    {
        alt: "Boy's Cornrows/Twist",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/boy/boys-cornrows.webp"
    },
    {
        alt: "Big Box Braids With Bead",
        occasions: "Casual/Everyday hairstyles",
        image: "styles/Casual/big-box-braids-with-beads.jpg"
    },
    //5
    {
        alt: "Baby Style 1",
        occasions: "Baby Hairstyles",
        image: "styles/babies/baby-hairstyle-1.webp"
    },
    {
        alt: "Baby Style 2",
        occasions: "Baby Hairstyles",
        image: "styles/babies/baby-hairstyle-2.webp"
    },
    {
        alt: "Baby Style 3",
        occasions: "Baby Hairstyles",
        image: "styles/babies/baby-hairstyle-3.webp"
    },
    {
        alt: "Baby Style 4",
        occasions: "Baby Hairstyles",
        image: "styles/babies/baby-hairstyle-4.webp"
    },
    {
        alt: "Baby Style 6",
        occasions: "Baby Hairstyles",
        image: "styles/babies/baby-hairstyle-6.webp"
    },





]

// Filter buttons for the service section
const filterButtons = ["All", "School event hairstyles", "Holiday/Seasonal hairstyles", "Special occasion hairstyles", "Casual/Everyday hairstyles", "Baby Hairstyles"];


addEventListener("DOMContentLoaded", function() {
    const buttonContainer = document.getElementById("button-container");
    const cardContainer = document.querySelector(".card-container");

    if (!buttonContainer || !cardContainer) return;

    // Render filter buttons from your filterButtons array

    buttonContainer.innerHTML = filterButtons
        .map((button, index) => `
            <button 
                class="service-button ${index === 0 ? 'active' : ""}"
                data-filter="${button}"
            >
                ${button}
            </button>
            `)
        .join("");

        
    //Render service cards based on selected category

    function renderServices(selectedService = "All") {
        const filtered = selectedService === "All" 
            ? services 
            : services.filter(service => service.occasions.toLowerCase() === selectedService.toLowerCase()
            );

        
        cardContainer.innerHTML = filtered
            .map(({ alt, occasions, image }) => `
                <div class="card" data-service="${alt}">
                    <div class="card-image-container">
                        <img class="card-image"  src="${image}" alt="${alt}">
                    </div>
                    <h3 class="card-text1">${alt}</h3>
                    <p class="card-text2">${occasions}</p>
                    <button class="service-btn booking">Book Now</button>
                </div>
            `)
            .join("");
    }


    //Handle button clicks directly on the container
    buttonContainer.addEventListener("click", (event) => {
        const clickedButton = event.target.closest(".service-button");
        if (!clickedButton) return;

        // Update active button styling
        buttonContainer.querySelectorAll(".service-button").forEach(btn => {
            btn.classList.remove("active")
        });
        clickedButton.classList.add("active");


        // Re-render cards for the chosen category
        renderServices(clickedButton.dataset.filter);   
    });

    // Initial render showing all services
    renderServices("All");

});

// PRICING SECTION FUNCTIONALITY
const ageTiers = [
    {
        label: "Kids",
        minAge: 3,
        maxAge: 7,
        minPrice: 8000,
        maxPrice: 12000
    },

    {
        label: "Pre-Teens",
        minAge: 8,
        maxAge: 12,
        minPrice: 10000,
        maxPrice: 14000
    },

    {
        label: "Teenagers",
        minAge: 13,
        maxAge: 16,
        minPrice: 12000,
        maxPrice: 16000
    },

    {
        label: "Older Teenagers",
        minAge: 17,
        maxAge: 20,
        minPrice: 14000,
        maxPrice: 20000
    }

];

function formatPrice(minPrice, maxPrice) {
    return `₦${minPrice.toLocaleString()} - ₦${maxPrice.toLocaleString()}`;
}

// DYNAMICALLY CREATING PRICING CARDS

document.addEventListener("DOMContentLoaded", function(){
    const pricingContainer = document.getElementById('pricing-grid');
    if (!pricingContainer) return;
    

    pricingContainer.innerHTML = ageTiers.map(({label, minAge, maxAge, minPrice, maxPrice}) => `
        <div class="card">
                    <h3 class="pricing-card-text1">${label}</h3>
                    <p class="pricing-card-text"> from ages: ${minAge} - ${maxAge}</p>
                    <p class="pricing-card-text">${formatPrice(minPrice, maxPrice)}</p>
                </div>
        `)
        .join("");
   
});


// BOOKING FUNCTIONALITY

document.addEventListener("click", function(event) {
    const bookButton = event.target.closest(".booking");
    if (!bookButton) return;

    event.preventDefault(); // Prevent default behavior if the button is inside a form or link

    const card = bookButton.closest(".card");
    const selectedService = card ? card.dataset.service : '';

    const phoneNumber = "2349136759942"; 
    const message = selectedService
        ? `Hello, I would like to book an appointment for the ${selectedService} hairstyle. How can I proceed?`
        : "Hello, I would like to book a hairstyle appointment. How can I proceed?";

    const encodedMessage = encodeURIComponent(message);

    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');

});