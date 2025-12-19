const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: inline-block;
            font-family: 'Poppins', sans-serif;
        }

        .category-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            cursor: pointer;
            transition: transform 0.2s;
        }

        .category-item:hover {
            transform: translateY(-5px);
        }

        .category-icon {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: #E9E9EA;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
        }

        .category-icon svg {
            width: 60px;
            height: 60px;
        }

        .category-label {
            font-size: 14px;
            color: #333;
            font-weight: 400;
            text-align: center;
        }
    </style>

    <div class="category-item">
        <div class="category-icon">
            <div id="icon-content"></div>
        </div>
        <span class="category-label" id="label"></span>
    </div>
`;

class PropertyCategory extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        
        const label = this.getAttribute('label') || 'Categoría';
        const type = this.getAttribute('type') || 'cuarto';
        
        this.shadowRoot.getElementById('label').textContent = label;
        this.shadowRoot.getElementById('icon-content').innerHTML = this.getIcon(type);
    }

    getIcon(type) {
        const icons = {
            cuarto: `
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M513.6 828.064c-0.384-3.712-0.416-7.52-0.672-11.296C512.64 811.2 512 805.696 512 800l0.064-1.024-0.064-1.024a288 288 0 0 1 288-288c36.192 0 70.688 6.976 102.592 19.168L496 122.528 96 522.496v499.424h520.48a286.976 286.976 0 0 1-102.88-193.856z" fill="#EAEAEA"></path><path d="M256 669.952h224v352H256z" fill="#434854"></path><path d="M768 511.808v-1.888h-96v30.272a286.272 286.272 0 0 1 96-28.384zM560.576 637.952H544v28.448a279.36 279.36 0 0 1 16.576-28.448zM640 558.496v-48.576h-96v96h41.76A290.24 290.24 0 0 1 640 558.496z" fill="#469FCC"></path><path d="M544 509.952h96v32h-96zM768 511.808v-1.888h-96v30.272a286.272 286.272 0 0 1 96-28.384zM560.576 637.952H544v28.448a279.36 279.36 0 0 1 16.576-28.448z" fill=""></path><path d="M238.24 1021.952a126.656 126.656 0 0 0 17.76-64 128 128 0 0 0-256 0c0 23.424 6.752 45.088 17.76 64h220.48z" fill="#3AAD73"></path><path d="M928 540.224v-30.272l-432-448-400 416v96l400-400 338.208 338.208a285.888 285.888 0 0 1 93.792 28.064z" fill=""></path><path d="M983.168 575.68c2.336-1.376 4.768-2.496 6.784-4.512l22.624-22.624a31.968 31.968 0 0 0 0-45.248L541.248 32l-22.624-22.624a31.968 31.968 0 0 0-45.248 0L450.752 32 11.424 471.328a31.968 31.968 0 0 0 0 45.248l22.624 22.624a31.968 31.968 0 0 0 45.248 0L496 122.528l406.592 406.56a287.04 287.04 0 0 1 80.576 46.592zM800 573.952c-123.68 0-224 100.32-224 224s100.32 224 224 224 224-100.32 224-224-100.32-224-224-224z" fill="#EF4D4D"></path><path d="M928 797.92a32 32 0 0 1-32 32h-192a32 32 0 1 1 0-64h192a32 32 0 0 1 32 32z" fill="#FFFFFF"></path></g></svg>
            `,
            departamento: `
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M64 96h896v928H64z" fill="#EAEAEA"></path><path d="M224 704h192v320H224z" fill="#434854"></path><path d="M608 640h192v224h-192zM608 160h192v224h-192zM224 160h192v224H224z" fill="#469FCC"></path><path d="M608 640h192v32h-192zM608 160h192v32h-192zM224 160h192v32H224z" fill=""></path><path d="M64 96h896v32H64z" fill=""></path><path d="M1024 64a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32V32a32 32 0 0 1 32-32h960a32 32 0 0 1 32 32v32zM1024 544a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32v-32a32 32 0 0 1 32-32h960a32 32 0 0 1 32 32v32z" fill="#EF4D4D"></path><path d="M238.24 1024A126.656 126.656 0 0 0 256 960a128 128 0 0 0-256 0c0 23.424 6.752 45.088 17.76 64h220.48zM896 832a127.744 127.744 0 0 0-116.224 75.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h360.384A126.944 126.944 0 0 0 1024 960a128 128 0 0 0-128-128z" fill="#3AAD73"></path><path d="M779.776 907.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h139.872A126.656 126.656 0 0 1 768 960c0-18.944 4.384-36.768 11.776-52.96z" fill=""></path><path d="M64 576h896v32H64z" fill=""></path></g></svg>
            `,
            casa: `
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M496 124.608L96 524.576V1024h832V556.576z" fill="#EAEAEA"></path><path d="M256 672h224v352H256z" fill="#434854"></path><path d="M544 640h96v96h-96zM672 640h96v96h-96zM672 512h96v96h-96zM544 512h96v96h-96z" fill="#469FCC"></path><path d="M544 512h96v32h-96zM672 512h96v32h-96zM544 640h96v32h-96zM672 640h96v32h-96z" fill=""></path><path d="M496 64L96 480v96L496 176 928 608v-96z" fill=""></path><path d="M1012.576 505.376L541.248 34.048l-22.624-22.624a31.968 31.968 0 0 0-45.248 0l-22.624 22.624L11.424 473.376a31.968 31.968 0 0 0 0 45.248l22.624 22.624a31.968 31.968 0 0 0 45.248 0L496 124.608l448.672 448.672a31.968 31.968 0 0 0 45.248 0l22.624-22.624a32.032 32.032 0 0 0 0.032-45.28z" fill="#EF4D4D"></path><path d="M238.24 1024A126.656 126.656 0 0 0 256 960a128 128 0 0 0-256 0c0 23.424 6.752 45.088 17.76 64h220.48zM896 832a127.744 127.744 0 0 0-116.224 75.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h360.384A126.944 126.944 0 0 0 1024 960a128 128 0 0 0-128-128z" fill="#3AAD73"></path><path d="M779.776 907.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h139.872A126.656 126.656 0 0 1 768 960c0-18.944 4.384-36.768 11.776-52.96z" fill=""></path></g></svg>
            `,
            estudio: `
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M512 191.648V32a32 32 0 0 0-32-32h-96a32 32 0 0 0-32 32v351.648H64v640h864v-416l-416-416z" fill="#EAEAEA"></path><path d="M512 1024V32a32 32 0 0 0-32-32h-96a32 32 0 0 0-32 32v992h160z" fill=""></path><path d="M608 768h224v256h-224z" fill="#434854"></path><path d="M832 608l-224-224v256h224zM128 480h160v160H128z" fill="#469FCC"></path><path d="M64 384h288v32H64zM928 672L512 256V192l416 416z" fill=""></path><path d="M352 288H32a32 32 0 0 0-32 32v32a32 32 0 0 0 32 32h320V288zM1009.472 573.6L512 76.128v135.744l429.6 429.6a31.968 31.968 0 0 0 45.248 0l22.624-22.624a31.968 31.968 0 0 0 0-45.248z" fill="#EF4D4D"></path><path d="M128 480h160v32H128zM608 416l224 224v-32l-224-224z" fill=""></path><path d="M238.24 1024A126.656 126.656 0 0 0 256 960a128 128 0 0 0-256 0c0 23.424 6.752 45.088 17.76 64h220.48zM896 832a127.744 127.744 0 0 0-116.224 75.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h360.384A126.944 126.944 0 0 0 1024 960a128 128 0 0 0-128-128z" fill="#3AAD73"></path><path d="M779.776 907.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h139.872A126.656 126.656 0 0 1 768 960c0-18.944 4.384-36.768 11.776-52.96z" fill=""></path></g></svg>
            `,
            residencia: `
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M0 352v608a64 64 0 0 0 64 64h896a64 64 0 0 0 64-64V352H0z" fill="#EAEAEA"></path><path d="M448 608h128v416h-128zM640 608h128v416h-128zM256 608h128v416H256zM64 608h128v416H64zM832 608h128v416h-128z" fill="#434854"></path><path d="M448 608h128v32h-128zM640 608h128v32h-128zM256 608h128v32H256zM64 608h128v32H64zM832 608h128v32h-128z" fill=""></path><path d="M0 352h1024v32H0z" fill=""></path><path d="M512 0c-141.376 0-256 96-256 256h512c0-160-114.624-256-256-256z" fill="#EF4D4D"></path><path d="M128 416a64 64 0 0 0-64 64v64h128v-64a64 64 0 0 0-64-64zM320 416a64 64 0 0 0-64 64v64h128v-64a64 64 0 0 0-64-64zM512 416a64 64 0 0 0-64 64v64h128v-64a64 64 0 0 0-64-64zM704 416a64 64 0 0 0-64 64v64h128v-64a64 64 0 0 0-64-64zM896 416a64 64 0 0 0-64 64v64h128v-64a64 64 0 0 0-64-64z" fill="#469FCC"></path><path d="M1024 352V286.016A30.016 30.016 0 0 0 993.984 256H30.016A30.016 30.016 0 0 0 0 286.016V352h1024z" fill="#EF4D4D"></path><path d="M128 416a64 64 0 0 0-64 64v32a64 64 0 0 1 128 0v-32a64 64 0 0 0-64-64zM320 416a64 64 0 0 0-64 64v32a64 64 0 0 1 128 0v-32a64 64 0 0 0-64-64zM512 416a64 64 0 0 0-64 64v32a64 64 0 0 1 128 0v-32a64 64 0 0 0-64-64zM704 416a64 64 0 0 0-64 64v32a64 64 0 0 1 128 0v-32a64 64 0 0 0-64-64zM896 416a64 64 0 0 0-64 64v32a64 64 0 0 1 128 0v-32a64 64 0 0 0-64-64z" fill=""></path><path d="M257.696 224A324.16 324.16 0 0 0 256 256h512c0-11.008-0.672-21.632-1.696-32H257.696z" fill=""></path><path d="M238.24 1024A126.656 126.656 0 0 0 256 960a128 128 0 0 0-256 0c0 23.424 6.752 45.088 17.76 64h220.48zM896 832a127.744 127.744 0 0 0-116.224 75.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h360.384A126.944 126.944 0 0 0 1024 960a128 128 0 0 0-128-128z" fill="#3AAD73"></path><path d="M779.776 907.04A94.848 94.848 0 0 0 736 896a96 96 0 0 0-96 96c0 11.296 2.304 21.952 5.888 32h139.872A126.656 126.656 0 0 1 768 960c0-18.944 4.384-36.768 11.776-52.96z" fill=""></path></g></svg>
            `
        };
        
        return icons[type] || icons.cuarto;
    }
}

customElements.define('property-category', PropertyCategory);

export default PropertyCategory;