const template = document.createElement('template');
template.innerHTML = `
    <style>
        :host {
            display: block;
            font-family: 'Poppins', sans-serif;
        }

        .contact-container {
            background: white;
            border-radius: 20px;
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .location-section {
            display: flex;
            align-items: flex-start;
            gap: 8px;
        }

        .location-icon {
            width: 16px;
            height: 16px;
            margin-top: 2px;
            flex-shrink: 0;
        }

        .location-icon svg {
            width: 100%;
            height: 100%;
            fill: #999;
        }

        .location-text {
            font-size: 14px;
            color: #999;
            font-weight: 300;
        }

        .address-section {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .address-label {
            font-size: 14px;
            font-weight: 500;
            color: #000;
        }

        .address-input {
            background: #F5F5F5;
            border: none;
            border-radius: 12px;
            padding: 12px 16px;
            font-size: 14px;
            color: #666;
            font-family: 'Poppins', sans-serif;
            font-weight: 300;
            outline: none;
        }

        .owner-section {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .owner-avatar {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: #D9D9D9;
            flex-shrink: 0;
            overflow: hidden;
        }

        .owner-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .owner-info {
            flex: 1;
        }

        .owner-label {
            font-size: 13px;
            color: #999;
            font-weight: 300;
            margin-bottom: 4px;
        }

        .owner-name {
            font-size: 16px;
            font-weight: 500;
            color: #000;
            margin-bottom: 2px;
        }

        .owner-member {
            font-size: 13px;
            color: #666;
            font-weight: 300;
        }

        .whatsapp-btn {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: #25D366;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.2s;
            flex-shrink: 0;
        }

        .whatsapp-btn:hover {
            transform: scale(1.1);
        }

        .whatsapp-btn svg {
            width: 28px;
            height: 28px;
        }

        .recommendation-section {
            display: flex;
            align-items: center;
            gap: 16px;
            background: #F5F5F5;
            padding: 16px;
            border-radius: 12px;
        }

        .recommendation-avatar {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: #D9D9D9;
            flex-shrink: 0;
        }

        .recommendation-text {
            flex: 1;
            font-size: 14px;
            color: #999;
            font-weight: 300;
        }

        .recommendation-icon {
            width: 56px;
            height: 56px;
            flex-shrink: 0;
        }

        .recommendation-icon svg {
            width: 100%;
            height: 100%;
            stroke: #D9D9D9;
        }

        @media (max-width: 768px) {
            .contact-container {
                padding: 20px;
            }

            .owner-avatar,
            .recommendation-avatar {
                width: 48px;
                height: 48px;
            }

            .whatsapp-btn {
                width: 44px;
                height: 44px;
            }

            .whatsapp-btn svg {
                width: 24px;
                height: 24px;
            }
        }
    </style>

    <div class="contact-container">
        <div style="width: 100%; display: flex; justify-content: center; margin-bottom: 12px;">
            <div style="width: 150px; height: 4px; background: #D9D9D9; border-radius: 2px;"></div>
        </div>
        <!-- Ubicación -->
        <div class="location-section">
            <div class="location-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C7.58172 2 4 6.00258 4 10.5C4 14.9622 6.55332 19.8124 10.5371 21.6744C11.4657 22.1085 12.5343 22.1085 13.4629 21.6744C17.4467 19.8124 20 14.9622 20 10.5C20 6.00258 16.4183 2 12 2ZM12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"/>
                </svg>
            </div>
            <span class="location-text" id="location"></span>
        </div>

        <!-- Dirección -->
        <div class="address-section">
            <label class="address-label">Dirección exacta</label>
            <input type="text" class="address-input" id="address" readonly>
        </div>

        <!-- Dueño -->
        <div class="owner-section">
            <div class="owner-avatar">
                <img id="ownerAvatar" src="" alt="Owner">
            </div>
            <div class="owner-info">
                <div class="owner-label">Dueño de el inmueble</div>
                <div class="owner-name" id="ownerName"></div>
                <div class="owner-member">Miembro desde <span id="memberSince"></span></div>
            </div>
            <button class="whatsapp-btn" id="whatsappBtn">
                <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
            </button>
        </div>

        <!-- Recomendación -->
        <div class="recommendation-section">
            <div class="recommendation-avatar"></div>
            <div class="recommendation-text" id="recommendationText">
                12 Personas<br>recomiendan este lugar
            </div>
            <div class="recommendation-icon">
            <svg viewBox="0 0 48 48" id="a" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><defs><style>.b{fill:none;stroke:#7D7D7D;stroke-linecap:round;stroke-linejoin:round;}</style></defs><path class="b" d="M29.4995,12.3739c.7719-.0965,1.5437,.4824,1.5437,1.2543h0l2.5085,23.8312c.0965,.7719-.4824,1.5437-1.2543,1.5437l-23.7347,2.5085c-.7719,.0965-1.5437-.4824-1.5437-1.2543h0l-2.5085-23.7347c-.0965-.7719,.4824-1.5437,1.2543-1.5437l23.7347-2.605Z"></path><path class="b" d="M12.9045,18.9347c-1.7367,.193-3.0874,1.7367-2.8945,3.5699,.193,1.7367,1.7367,3.0874,3.5699,2.8945,1.7367-.193,3.0874-1.7367,2.8945-3.5699s-1.8332-3.0874-3.5699-2.8945h0Zm8.7799,5.596l-4.6312,5.6925c-.193,.193-.4824,.2894-.6754,.0965h0l-1.0613-.8683c-.193-.193-.5789-.0965-.6754,.0965l-5.0171,6.1749c-.193,.193-.193,.5789,.0965,.6754-.0965,.0965,.0965,.0965,.193,.0965l19.9719-2.1226c.2894,0,.4824-.2894,.4824-.5789,0-.0965-.0965-.193-.0965-.2894l-7.8151-9.0694c-.2894-.0965-.5789-.0965-.7719,.0965h0Z"></path><path class="b" d="M16.2814,13.8211l.6754-6.0784c.0965-.7719,.7719-1.3508,1.5437-1.2543l23.7347,2.5085c.7719,.0965,1.3508,.7719,1.2543,1.5437h0l-2.5085,23.7347c0,.6754-.7719,1.2543-1.5437,1.2543l-6.1749-.6754"></path><path class="b" d="M32.7799,29.9337l5.3065,.5789c.2894,0,.4824-.193,.5789-.4824,0-.0965,0-.193-.0965-.2894l-5.789-10.5166c-.0965-.193-.4824-.2894-.6754-.193h0l-.3859,.3859"></path></g></svg>
            </div>
        </div>
    </div>
`;

class ContactInfo extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['location', 'address', 'owner-avatar', 'owner-name', 'member-since', 'whatsapp', 'recommendations'];
    }

    connectedCallback() {
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        this.updateInfo();
        this.setupWhatsApp();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.updateInfo();
        }
    }

    updateInfo() {
        if (!this.shadowRoot) return;

        const location = this.getAttribute('location') || 'Luz de America, Santo Domingo';
        const address = this.getAttribute('address') || 'i-MVW+9RX, Luz de América';
        const ownerAvatar = this.getAttribute('owner-avatar') || '';
        const ownerName = this.getAttribute('owner-name') || 'Auron Play';
        const memberSince = this.getAttribute('member-since') || 'hace 2 años';
        const recommendations = this.getAttribute('recommendations') || '12';

        this.shadowRoot.getElementById('location').textContent = location;
        this.shadowRoot.getElementById('address').value = address;

        const avatarImg = this.shadowRoot.getElementById('ownerAvatar');
        if (ownerAvatar) {
            avatarImg.src = ownerAvatar;
        } else {
            avatarImg.style.display = 'none';
        }

        this.shadowRoot.getElementById('ownerName').textContent = ownerName;
        this.shadowRoot.getElementById('memberSince').textContent = memberSince;
        this.shadowRoot.getElementById('recommendationText').innerHTML =
            `${recommendations} Personas<br>recomiendan este lugar`;
    }

    setupWhatsApp() {
        const whatsappBtn = this.shadowRoot.getElementById('whatsappBtn');
        whatsappBtn.addEventListener('click', () => {
            const phone = this.getAttribute('whatsapp') || '593963483452';
            window.open(`https://wa.me/${phone}`, '_blank');
        });
    }
}

customElements.define('contact-info', ContactInfo);

export default ContactInfo;