const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Poppins', sans-serif;
        }

        .features-container {
            padding: 20px;
        }

        .section {
            margin-bottom: 32px;
        }

        .section:last-child {
            margin-bottom: 0;
        }

        .section-title {
            font-size: 16px;
            font-weight: 400;
            color: #999;
            margin-bottom: 16px;
        }

        .feature-item {
            display: flex;
            align-items: flex-start;
            gap: 16px;
            margin-bottom: 20px;
        }

        .feature-item:last-child {
            margin-bottom: 0;
        }

        .feature-icon {
            width: 40px;
            height: 40px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .feature-icon svg,
        .feature-icon img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .feature-content {
            flex: 1;
        }

        .feature-title {
            font-size: 18px;
            font-weight: 500;
            color: #000;
            margin-bottom: 4px;
        }

        .feature-description {
            font-size: 14px;
            font-weight: 300;
            color: #999;
            font-style: italic;
        }

        @media (max-width: 768px) {
            .features-container {
                padding: 16px;
            }

            .section-title {
                font-size: 14px;
            }

            .feature-title {
                font-size: 16px;
            }

            .feature-description {
                font-size: 13px;
            }

            .feature-icon {
                width: 36px;
                height: 36px;
            }
        }
    </style>

    <div class="features-container">
        <!-- Cuenta con -->
        <div class="section">
            <h3 class="section-title">Cuenta con:</h3>
            
            <div class="feature-item">
                <div class="feature-icon">
                    <svg height="200px" width="200px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path style="fill:#85C0C9;" d="M9.809,458.978c-5.418,0-9.809-4.392-9.809-9.809v-39.772c0-5.417,4.39-9.809,9.809-9.809 s9.809,4.392,9.809,9.809v39.772C19.618,454.586,15.227,458.978,9.809,458.978z"></path> <path style="fill:#85C0C9;" d="M170.662,504.753c-5.418,0-9.809-4.392-9.809-9.809v-39.772c0-5.417,4.39-9.809,9.809-9.809 c5.418,0,9.809,4.392,9.809,9.809v39.772C180.471,500.361,176.081,504.753,170.662,504.753z"></path> <path style="fill:#85C0C9;" d="M341.329,458.978c-5.418,0-9.809-4.392-9.809-9.809v-39.772c0-5.417,4.39-9.809,9.809-9.809 s9.809,4.392,9.809,9.809v39.772C351.137,454.586,346.747,458.978,341.329,458.978z"></path> <path style="fill:#85C0C9;" d="M502.191,504.753c-5.418,0-9.809-4.392-9.809-9.809v-39.772c0-5.417,4.39-9.809,9.809-9.809 s9.809,4.392,9.809,9.809v39.772C512,500.361,507.609,504.753,502.191,504.753z"></path> </g> <polygon style="fill:#ADE6F7;" points="170.662,53.022 170.662,461.06 0,415.285 0,7.247 "></polygon> <polygon style="fill:#99D3E0;" points="341.33,7.252 170.662,53.027 170.662,461.058 341.33,415.283 "></polygon> <polygon style="fill:#ADE6F7;" points="512,53.022 512,461.06 341.325,415.285 341.325,7.247 "></polygon> <polygon style="fill:#FF6F52;" points="170.662,256.041 170.662,461.06 0,415.285 0,210.266 "></polygon> <polygon style="fill:#E25749;" points="341.33,210.267 170.662,256.042 170.662,461.058 341.33,415.283 "></polygon> <polygon style="fill:#FF6F52;" points="512,256.041 512,461.06 341.325,415.285 341.325,210.266 "></polygon> <g> <path style="fill:#85C0C9;" d="M391.626,228.854c-1.84,0-3.682-0.702-5.086-2.107c-14.26-14.26-22.113-33.218-22.113-53.384 s7.854-39.125,22.113-53.384c11.679-11.679,27.206-18.111,43.724-18.111c16.517,0,32.045,6.432,43.724,18.111 c19.849,19.849,19.849,52.146,0,71.994c-16.437,16.44-43.188,16.44-59.629,0c-13.713-13.713-13.713-36.025,0-49.738 c2.807-2.808,7.365-2.808,10.171,0c2.809,2.809,2.809,7.363,0,10.173c-8.102,8.103-8.102,21.288,0.001,29.393 c10.832,10.833,28.455,10.829,39.284,0c14.239-14.24,14.239-37.409-0.001-51.649c-8.961-8.963-20.877-13.897-33.55-13.897 c-12.674,0-24.59,4.935-33.552,13.897c-11.542,11.542-17.899,26.888-17.899,43.212s6.356,31.668,17.899,43.212 c2.809,2.809,2.809,7.363,0,10.173C395.309,228.152,393.466,228.854,391.626,228.854z"></path> <path style="fill:#85C0C9;" d="M291.032,228.854c-1.841,0-3.682-0.702-5.086-2.107c-2.809-2.809-2.809-7.363,0-10.173 c11.542-11.542,17.899-26.888,17.899-43.212c0-16.322-6.356-31.668-17.899-43.212c-8.963-8.963-20.877-13.897-33.552-13.897 c-12.673,0-24.59,4.935-33.552,13.897c-14.239,14.24-14.239,37.409,0.001,51.649c10.832,10.833,28.455,10.829,39.284,0 c8.102-8.103,8.102-21.289,0-29.393c-2.809-2.809-2.809-7.363,0-10.173c2.807-2.808,7.365-2.808,10.171,0 c13.713,13.713,13.713,36.025,0.001,49.738c-16.44,16.44-43.189,16.44-59.63,0c-19.849-19.849-19.849-52.146,0-71.994 c11.679-11.679,27.207-18.111,43.724-18.111c16.518,0,32.045,6.432,43.724,18.111c14.26,14.26,22.113,33.218,22.113,53.384 s-7.854,39.125-22.113,53.384C294.715,228.152,292.872,228.854,291.032,228.854z"></path> <path style="fill:#85C0C9;" d="M50.292,228.854c-1.84,0-3.682-0.702-5.086-2.107c-14.26-14.26-22.113-33.218-22.113-53.384 s7.854-39.125,22.113-53.384c24.109-24.109,63.34-24.109,87.447,0c19.849,19.849,19.849,52.146,0,71.994 c-16.437,16.44-43.188,16.44-59.629,0c-13.713-13.713-13.713-36.025,0-49.738c2.807-2.808,7.365-2.808,10.171,0 c2.809,2.809,2.809,7.363,0,10.173c-8.102,8.103-8.102,21.288,0.001,29.393c10.832,10.833,28.455,10.829,39.284,0 c14.239-14.24,14.239-37.409-0.001-51.649c-18.5-18.501-48.601-18.5-67.104,0c-11.542,11.542-17.899,26.888-17.899,43.212 s6.356,31.668,17.899,43.212c2.809,2.809,2.809,7.363,0,10.173C53.974,228.152,52.132,228.854,50.292,228.854z"></path> <path style="fill:#85C0C9;" d="M512,244.27v20.311l-170.675-45.775L173.2,263.901c-0.824,0.222-1.687,0.327-2.537,0.327 c-0.85,0-1.713-0.105-2.537-0.327L0,218.806v-20.311l170.662,45.775l168.125-45.095c0.837-0.222,1.687-0.34,2.537-0.34 c0.863,0,1.713,0.118,2.55,0.34L512,244.27z"></path> </g> </g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Espaciosa y cómoda</div>
                    <div class="feature-description">5 habitaciones y 2 baños completos.</div>
                </div>
            </div>

            <div class="feature-item">
                <div class="feature-icon">
                    <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512.006 512.006" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <rect x="32.138" y="65.936" style="fill:#909FA5;" width="447.72" height="402.945"></rect> <rect x="90.192" y="58.185" style="fill:#CFDCE5;" width="331.609" height="107.298"></rect> <rect x="90.192" y="58.185" style="fill:#B8C5CC;" width="331.609" height="64.157"></rect> <g> <rect y="402.2" style="fill:#CFDCE5;" width="135.622" height="66.681"></rect> <rect x="32.138" y="107.535" style="fill:#CFDCE5;" width="71.347" height="233.407"></rect> </g> <g> <rect x="32.138" y="107.535" style="fill:#B8C5CC;" width="20.23" height="233.407"></rect> <rect x="32.138" y="97.57" style="fill:#B8C5CC;" width="71.347" height="39.156"></rect> </g> <g> <polygon style="fill:#CFDCE5;" points="9.876,371.568 21.338,340.939 114.282,340.939 125.743,371.568 114.282,402.198 21.338,402.198 "></polygon> <polygon style="fill:#CFDCE5;" points="9.876,76.904 125.743,76.904 114.282,107.533 21.338,107.533 "></polygon> <rect x="376.384" y="402.2" style="fill:#CFDCE5;" width="135.622" height="66.681"></rect> <rect x="408.515" y="107.535" style="fill:#CFDCE5;" width="71.347" height="233.407"></rect> </g> <g> <rect x="408.515" y="107.535" style="fill:#B8C5CC;" width="20.23" height="233.407"></rect> <rect x="408.515" y="100.96" style="fill:#B8C5CC;" width="71.347" height="35.766"></rect> </g> <g> <polygon style="fill:#CFDCE5;" points="502.13,371.568 490.659,402.198 397.72,402.198 386.26,371.568 397.72,340.938 490.659,340.938 "></polygon> <polygon style="fill:#CFDCE5;" points="386.257,76.904 502.124,76.904 490.664,107.533 397.718,107.533 "></polygon> </g> <g> <polygon style="fill:#B8C5CC;" points="125.745,371.568 114.274,402.198 21.336,402.198 9.876,371.568 "></polygon> <polygon style="fill:#B8C5CC;" points="502.13,371.568 490.659,402.198 397.72,402.198 386.26,371.568 "></polygon> <path style="fill:#B8C5CC;" d="M408.519,165.482H103.481c19.206,0,34.775,15.569,34.775,34.775h235.488 C373.744,181.05,389.313,165.482,408.519,165.482z"></path> </g> <rect x="163.088" y="238.491" style="fill:#557384;" width="185.831" height="230.39"></rect> <polygon style="fill:#B8C5CC;" points="357.393,468.876 340.446,468.876 340.446,246.96 171.562,246.96 171.562,468.876 154.615,468.876 154.615,230.013 357.393,230.013 "></polygon> <path style="fill:#678693;" d="M330.543,376.581c0,36.627-9.514,69.558-24.652,92.295h-99.773 c-15.138-22.737-24.652-55.668-24.652-92.295c0-68.612,33.367-124.232,74.539-124.232 C297.164,252.349,330.543,307.969,330.543,376.581z"></path> <path style="fill:#FCD577;" d="M246.161,264.783c0,62.508-44.235,51.929-43.274,94.242c0.427,18.774,12.937,31.241,29.228,37.009 c4.648,1.646,8.874-3.332,6.587-7.7c-6.714-12.824-11.159-33.682,15.152-51.427c1.189,24.061,21.157,27.888,21.157,45.198 c0,2.185-0.138,4.155-0.38,5.929c-0.58,4.267,3.854,7.47,7.744,5.623c13.693-6.5,24.239-18.276,26.294-35.595 C315.4,301.326,246.161,264.783,246.161,264.783z"></path> <polygon style="fill:#BA6B24;" points="309.283,450.9 287.514,420.227 256.001,442.594 224.486,420.227 202.717,450.9 223.502,465.656 228.048,468.875 293.046,468.875 288.499,465.656 "></polygon> <rect y="43.125" style="fill:#CFDCE5;" width="512.006" height="34.91"></rect> </g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Áreas sociales</div>
                    <div class="feature-description">Sala, comedor y cocina amplios</div>
                </div>
            </div>

            <div class="feature-item">
                <div class="feature-icon">
                    <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <polyline style="fill:#CFDCE5;" points="269.93,350.076 269.93,512 242.061,512 242.061,350.076 "></polyline> <polyline style="fill:#BAC6CC;" points="269.93,330.691 269.93,391.127 242.061,391.127 242.061,330.691 "></polyline> <g> <rect x="123.153" y="315.866" style="fill:#FCD577;" width="30.788" height="196.133"></rect> <rect x="358.057" y="315.866" style="fill:#FCD577;" width="30.788" height="196.133"></rect> </g> <g> <rect x="123.153" y="302.045" style="fill:#EAC36E;" width="30.788" height="35.486"></rect> <rect x="358.057" y="302.045" style="fill:#EAC36E;" width="30.788" height="35.486"></rect> <rect x="153.941" y="315.866" style="fill:#EAC36E;" width="204.115" height="34.209"></rect> </g> <polyline style="fill:#CFDCE5;" points="242.061,298.762 242.061,96.927 269.93,96.927 269.93,298.762 "></polyline> <g> <polyline style="fill:#BAC6CC;" points="252.708,350.076 252.708,512 242.061,512 242.061,350.076 "></polyline> <polyline style="fill:#BAC6CC;" points="242.061,298.762 242.061,96.927 252.708,96.927 252.708,298.762 "></polyline> <polyline style="fill:#BAC6CC;" points="242.061,181.31 242.061,96.927 269.93,96.927 269.93,181.31 "></polyline> </g> <g> <rect x="99.203" y="281.656" style="fill:#FCD577;" width="313.585" height="34.209"></rect> </g> <path style="fill:#FF6F52;" d="M482.636,96.926c-73.744,23.297-150.19,34.939-226.636,34.939c-29.568,0-59.136-1.745-88.545-5.234 c-46.627-5.519-92.867-15.417-138.091-29.705L256,0L482.636,96.926z"></path> <path style="fill:#E25749;" d="M256,0l-88.545,126.631c-46.627-5.519-92.867-15.417-138.091-29.705L256,0z"></path> </g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Opciones de ocio</div>
                    <div class="feature-description">Patio trasero y  aparcamiento.</div>
                </div>
            </div>
        </div>

        <hr class="mx-4">

        <!-- Incluye -->
        <div class="section">
            <h3 class="section-title">Incluye:</h3>
            
            <div class="feature-item">
                <div class="feature-icon">
                <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M512 512m-480 0a480 480 0 1 0 960 0 480 480 0 1 0-960 0Z" fill="#DEFCF9"></path><path d="M691.2 441.6L512 179.2c-6.4-6.4-19.2-6.4-25.6 0l-179.2 256c-102.4 147.2-6.4 364.8 172.8 371.2h38.4c179.2-6.4 275.2-217.6 172.8-364.8z" fill="#18DFB7"></path><path d="M608 524.8l-128 160c-6.4 6.4-12.8 0-12.8-6.4l12.8-83.2c0-6.4 0-6.4-6.4-6.4H377.6c-6.4-6.4-6.4-12.8 0-12.8L512 409.6c6.4-6.4 12.8 0 12.8 6.4l-25.6 89.6c0 6.4 6.4 6.4 12.8 6.4h96c6.4 0 6.4 6.4 0 12.8z" fill="#FFFFFF"></path></g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Servicios básicos</div>
                    <div class="feature-description">Agua y Luz</div>
                </div>
            </div>

            <div class="feature-item">
                <div class="feature-icon">
                    <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M512 512m-480 0a480 480 0 1 0 960 0 480 480 0 1 0-960 0Z" fill="#FFE8CD"></path><path d="M678.4 780.8H345.6c-25.6 0-44.8-19.2-44.8-44.8V249.6c0-25.6 19.2-44.8 44.8-44.8h332.8c25.6 0 44.8 19.2 44.8 44.8v486.4c0 25.6-19.2 44.8-44.8 44.8z" fill="#FF9D1C"></path><path d="M633.6 608H390.4c-19.2 0-32-12.8-32-32V294.4c0-19.2 12.8-32 32-32H640c19.2 0 32 12.8 32 32V576c-6.4 19.2-19.2 32-38.4 32z" fill="#FFCA83"></path><path d="M512 697.6m-38.4 0a38.4 38.4 0 1 0 76.8 0 38.4 38.4 0 1 0-76.8 0Z" fill="#FFFFFF"></path></g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Wifi</div>
                    <div class="feature-description">Conexión a internet</div>
                </div>
            </div>

            <div class="feature-item">
                <div class="feature-icon">
                    <svg viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M512 512m-480 0a480 480 0 1 0 960 0 480 480 0 1 0-960 0Z" fill="#E5F1FF"></path><path d="M512 179.2c-96 102.4-262.4 236.8-262.4 384s115.2 262.4 262.4 262.4 262.4-115.2 262.4-262.4-160-281.6-262.4-384z" fill="#9FC8FE"></path><path d="M512 684.8c-57.6 0-102.4-44.8-102.4-108.8 0-57.6 64-102.4 102.4-147.2 38.4 44.8 102.4 89.6 102.4 147.2 0 57.6-44.8 108.8-102.4 108.8z" fill="#72AEFD"></path></g></svg>
                </div>
                <div class="feature-content">
                    <div class="feature-title">Lavandería</div>
                    <div class="feature-description">Lavadero compartido</div>
                </div>
            </div>
        </div>
    </div>
`;

class PropertyFeatures extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}

customElements.define('property-features', PropertyFeatures);

export default PropertyFeatures;