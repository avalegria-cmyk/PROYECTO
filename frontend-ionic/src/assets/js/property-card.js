const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Poppins', sans-serif;
        }

        .property-card {
            background: #E9E9EA;
            border-radius: 24px;
            padding: 16px;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .property-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        /* Estilos del carrusel */
        .carousel-container {
            position: relative;
            width: 100%;
            overflow: hidden;
            margin-bottom: 12px;
        }

        .carousel-wrapper {
            display: flex;
            transition: transform 0.3s ease-in-out;
        }

        .carousel-slide {
            min-width: 100%;
            height: 200px;
            background: #D9D9D9;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .carousel-slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .carousel-dots {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-top: 8px;
        }

        .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #D9D9D9;
            cursor: pointer;
            transition: background 0.3s;
        }

        .dot.active {
            background: #999;
        }

        .card-info {
            margin-top: 12px;
        }

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 4px;
        }

        .price {
            font-size: 18px;
            font-weight: 600;
            color: #000;
        }

        .rating {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 16px;
            font-weight: 500;
            color: #000;
        }

        .rating svg {
            width: 18px;
            height: 18px;
            fill: #4A5568;
        }

        .title {
            font-size: 16px;
            font-weight: 400;
            color: #000;
            margin-bottom: 4px;
        }

        .location {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 14px;
            color: #999;
            font-weight: 300;
        }

        .location svg {
            width: 14px;
            height: 14px;
            fill: #999;
        }

        @media (max-width: 768px) {
            .carousel-slide {
                height: 160px;
            }

            .property-card {
                border-radius: 16px;
                padding: 12px;
            }

            .price {
                font-size: 16px;
            }

            .rating {
                font-size: 14px;
            }

            .rating svg {
                width: 16px;
                height: 16px;
            }

            .title {
                font-size: 14px;
            }

            .location {
                font-size: 12px;
            }
        }
    </style>

    <div class="property-card">
        <!-- Carrusel integrado -->
        <div class="carousel-container">
            <div class="carousel-wrapper" id="carouselWrapper"></div>
            <div class="carousel-dots" id="carouselDots"></div>
        </div>
        
        <div class="card-info">
            <div class="card-header">
                <span class="price" id="price"></span>
                <div class="rating">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M18.4834 16.7674C17.8471 16.9195 17.1829 17 16.5 17C11.8056 17 8 13.1944 8 8.50001C8 8.01653 8.04036 7.54249 8.11791 7.08105C8.08172 7.11586 8.04432 7.14792 8.00494 7.17781C7.72433 7.39083 7.37485 7.46991 6.67589 7.62806L6.03954 7.77204C3.57986 8.32856 2.35002 8.60682 2.05742 9.54774C1.76482 10.4887 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19042 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62117 22.3417 7.77267 21.8116 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0249 12 20.0249C12.3469 20.0249 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8116 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.4834 16.7674Z" fill="#1C274C"></path> <path opacity="0.5" d="M9.15302 5.40838L8.82532 5.99623C8.46538 6.64194 8.28541 6.96479 8.0048 7.17781C8.04418 7.14791 8.08158 7.11586 8.11777 7.08105C8.04022 7.54249 7.99986 8.01653 7.99986 8.50001C7.99986 13.1944 11.8054 17 16.4999 17C17.1828 17 17.8469 16.9195 18.4833 16.7674L18.4649 16.5776C18.3928 15.8341 18.3568 15.4624 18.464 15.1177C18.5712 14.773 18.8094 14.4944 19.2859 13.9372L19.7198 13.4299C21.3966 11.4691 22.235 10.4886 21.9424 9.54773C21.6498 8.60682 20.42 8.32856 17.9603 7.77203L17.324 7.62805C16.625 7.4699 16.2755 7.39083 15.9949 7.17781C15.7143 6.96479 15.5343 6.64194 15.1744 5.99624L14.8467 5.40837C13.58 3.13612 12.9467 2 11.9999 2C11.053 2 10.4197 3.13613 9.15302 5.40838Z" fill="#1C274C"></path> </g></svg>
                    <span id="rating"></span>
                </div>
            </div>
            <div class="title" id="title"></div>
            <div class="location">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C7.58172 2 4 6.00258 4 10.5C4 14.9622 6.55332 19.8124 10.5371 21.6744C11.4657 22.1085 12.5343 22.1085 13.4629 21.6744C17.4467 19.8124 20 14.9622 20 10.5C20 6.00258 16.4183 2 12 2ZM12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"/>
                </svg>
                <span id="location"></span>
            </div>
        </div>
    </div>
`;

class PropertyCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.currentIndex = 0;
        this.images = [];
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        // Obtener datos de los atributos
        const price = this.getAttribute('price') || '$0';
        const rating = this.getAttribute('rating') || '0';
        const title = this.getAttribute('title') || 'Propiedad';
        const location = this.getAttribute('location') || 'Ubicación';
        const imagesAttr = this.getAttribute('images') || '[]';

        this.images = JSON.parse(imagesAttr);

        // Insertar datos
        this.shadowRoot.getElementById('price').textContent = price;
        this.shadowRoot.getElementById('rating').textContent = rating;
        this.shadowRoot.getElementById('title').textContent = title;
        this.shadowRoot.getElementById('location').textContent = location;

        // Renderizar carrusel
        this.renderCarousel();
        this.setupDots();

        const card = this.shadowRoot.querySelector('.property-card');
        card.addEventListener('click', () => {
            // Emitir un evento personalizado en lugar de navegar directamente
            // Esto permite que Angular Router maneje la navegación
            const navEvent = new CustomEvent('navigate-to-detail', {
                bubbles: true,
                composed: true,  // Permite que el evento salga del Shadow DOM
                detail: {
                    price: this.getAttribute('price'),
                    rating: this.getAttribute('rating'),
                    title: this.getAttribute('title'),
                    location: this.getAttribute('location'),
                    images: this.getAttribute('images')
                }
            });
            this.dispatchEvent(navEvent);
        });
    }

    renderCarousel() {
        const wrapper = this.shadowRoot.getElementById('carouselWrapper');
        wrapper.innerHTML = '';

        this.images.forEach((image, index) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';

            const img = document.createElement('img');
            img.src = image;
            img.alt = `Slide ${index + 1}`;

            slide.appendChild(img);
            wrapper.appendChild(slide);
        });
    }

    setupDots() {
        const dotsContainer = this.shadowRoot.getElementById('carouselDots');
        dotsContainer.innerHTML = '';

        this.images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => this.goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    goToSlide(index) {
        this.currentIndex = index;
        const wrapper = this.shadowRoot.getElementById('carouselWrapper');
        wrapper.style.transform = `translateX(-${index * 100}%)`;

        const dots = this.shadowRoot.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }


}

customElements.define('property-card', PropertyCard);

export default PropertyCard;