const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            width: 100%;
            font-family: 'Poppins', sans-serif;
        }

        .carousel-container {
            position: relative;
            width: 100%;
            overflow: hidden;
        }

        .carousel-wrapper {
            display: flex;
            transition: transform 0.3s ease-in-out;
        }

        .carousel-slide {
            min-width: 100%;
            height: 250px;
            background: #E9E9EA;
            border-radius: 24px;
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
            margin-top: 12px;
        }

        .dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #D9D9D9;
            cursor: pointer;
            transition: background 0.3s;
        }

        .dot.active {
            background: #999;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .carousel-slide {
                height: 200px;
                border-radius: 16px;
            }
        }

        @media (max-width: 480px) {
            .carousel-slide {
                height: 180px;
            }
            
            .dot {
                width: 8px;
                height: 8px;
            }
        }
    </style>

    <div class="carousel-container">
        <div class="carousel-wrapper" id="carouselWrapper"></div>
        <div class="carousel-dots" id="carouselDots"></div>
    </div>
`;

class ImageCarousel extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.currentIndex = 0;
        this.images = [];
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        // Obtener imágenes del atributo
        const imagesAttr = this.getAttribute('images');
        if (imagesAttr) {
            this.images = JSON.parse(imagesAttr);
        }

        this.render();
        this.setupDots();
        this.startAutoPlay();
    }

    startAutoPlay() {
        // Auto-play cada 3 segundos
        this.autoPlayInterval = setInterval(() => {
            const nextIndex = (this.currentIndex + 1) % this.images.length;
            this.goToSlide(nextIndex);
        }, 3000);
    }

    disconnectedCallback() {
        // Limpiar interval cuando el elemento se destruye
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }

    render() {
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

        // Actualizar dots
        const dots = this.shadowRoot.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        // Reiniciar auto-play
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.startAutoPlay();
        }
    }
}

customElements.define('image-carousel', ImageCarousel);

export default ImageCarousel;