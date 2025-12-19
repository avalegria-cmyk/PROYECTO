const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Poppins', sans-serif;
        }

        .gallery-container {
            display: grid;
            gap: 12px;
            width: 100%;
            position: relative;
        }

        /* 1 imagen */
        .gallery-container.count-1 {
            grid-template-columns: 1fr;
        }

        /* 2 imágenes */
        .gallery-container.count-2 {
            grid-template-columns: 2fr 1fr;
            grid-template-rows: 1fr;
        }

        /* 3 imágenes */
        .gallery-container.count-3 {
            grid-template-columns: 2fr 1fr;
            grid-template-rows: 1fr 1fr;
        }

        /* 4+ imágenes */
        .gallery-container.count-4,
        .gallery-container.count-more {
            grid-template-columns: 2fr 1fr;
            grid-template-rows: 1fr 1fr;
        }

        .gallery-item {
            position: relative;
            border-radius: 16px;
            overflow: hidden;
            background: #E9E9EA;
            cursor: pointer;
            transition: transform 0.2s;
        }

        .gallery-item:hover {
            transform: scale(0.98);
        }

        .gallery-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        /* Primera imagen (grande) */
        .gallery-item.main {
            grid-row: span 2;
            height: 400px;
        }

        /* Imágenes pequeñas */
        .gallery-item.small {
            height: 194px;
        }

        /* Botón de regreso */
        .back-button {
            position: absolute;
            bottom: 20px;
            left: 20px;
            width: 48px;
            height: 48px;
            background: white;
            border: none;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            z-index: 10;
            transition: transform 0.2s;
        }

        .back-button:hover {
            transform: scale(1.1);
        }

        .back-button svg {
            width: 30px;
            height: 30px;
        }

        @media (max-width: 768px) {
            .gallery-container {
                gap: 8px;
            }

            .gallery-item.main {
                height: 300px;
            }

            .gallery-item.small {
                height: 146px;
            }

            .back-button {
                width: 40px;
                height: 40px;
                top: 15px;
                left: 15px;
            }

            .back-button svg {
                width: 20px;
                height: 20px;
            }
        }

        @media (max-width: 480px) {
            .gallery-container.count-2,
            .gallery-container.count-3,
            .gallery-container.count-4,
            .gallery-container.count-more {
                grid-template-columns: 1fr;
                grid-template-rows: auto;
            }

            .gallery-item.main {
                grid-row: span 1;
                height: 250px;
            }

            .gallery-item.small {
                height: 150px;
            }
        }
    </style>

    <div class="gallery-container" id="galleryContainer">
        <button class="back-button" id="backButton">
        <svg height="200px" width="200px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 511.999 511.999" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <polygon style="fill:#CCE9F9;" points="511.999,145.102 470.412,145.102 470.412,235.206 79.606,235.206 200.941,113.871 171.535,84.465 0,255.999 171.535,427.533 200.941,398.128 79.606,276.792 511.999,276.792 "></polygon> <polygon style="fill:#93C7EF;" points="470.412,145.102 470.412,235.206 255.999,235.206 255.999,276.792 511.999,276.792 511.999,145.102 "></polygon> <polygon style="fill:#3C5D76;" points="470.412,145.102 469.475,276.792 511.999,276.792 511.999,145.102 "></polygon> </g></svg>
        </button>
    </div>
`;

class ImageGallery extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.images = [];
    }

    static get observedAttributes() {
        return ['images'];
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        this.setupBackButton();
        
        // Renderizar si ya hay imágenes
        const imagesAttr = this.getAttribute('images');
        if (imagesAttr) {
            console.log('connectedCallback - imágenes encontradas:', imagesAttr);
            this.updateImages(imagesAttr);
        }
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'images' && newValue && newValue !== oldValue) {
            console.log('attributeChangedCallback - nuevas imágenes:', newValue);
            this.updateImages(newValue);
        }
    }

    updateImages(imagesAttr) {
        try {
            this.images = JSON.parse(imagesAttr);
            console.log('Imágenes parseadas:', this.images);
            this.render();
        } catch (error) {
            console.error('Error al parsear imágenes:', error);
        }
    }

    render() {
        const container = this.shadowRoot.getElementById('galleryContainer');
        const backButton = this.shadowRoot.getElementById('backButton');
        
        if (!this.images || this.images.length === 0) {
            console.warn('No hay imágenes para renderizar');
            return;
        }

        console.log('Renderizando', this.images.length, 'imágenes');
        
        const count = this.images.length;
        container.className = 'gallery-container';
        
        if (count === 1) {
            container.classList.add('count-1');
        } else if (count === 2) {
            container.classList.add('count-2');
        } else if (count === 3) {
            container.classList.add('count-3');
        } else if (count === 4) {
            container.classList.add('count-4');
        } else {
            container.classList.add('count-more');
        }

        while (container.children.length > 1) {
            container.removeChild(container.lastChild);
        }

        // Renderizar imágenes
        this.images.forEach((image, index) => {
            if (index >= 4) return; 
            
            const item = document.createElement('div');

            if (index === 0) {
                item.className = 'gallery-item main';
            } else {
                item.className = 'gallery-item small';
            }

            const img = document.createElement('img');
            img.src = image;
            img.alt = `Imagen ${index + 1}`;
            img.onerror = () => {
                console.error('Error cargando imagen:', image);
            };
            img.onload = () => {
                console.log('Imagen cargada:', image);
            };
            
            item.appendChild(img);
            container.appendChild(item);
        });
    }

    setupBackButton() {
        const backButton = this.shadowRoot.getElementById('backButton');
        backButton.addEventListener('click', (e) => {
            e.stopPropagation();
            window.history.back();
        });
    }
}

customElements.define('image-gallery', ImageGallery);

export default ImageGallery;