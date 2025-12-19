// Web Component para la navegación inferior
class BottomNavbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.activeIndex = 0;
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
    this.updateFollowerPosition();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          font-family: 'Roboto', sans-serif;
        }
        
        .navbar-container {
          background-color: transparent;
          height: 80px;
          display: flex;
          position: relative;
          overflow: visible;
          width: 100%;
          
        }

        .navbar-list {
          list-style-type: none;
          margin: 0;
          padding: 0;
          position: absolute;
          bottom: 0;
          width: 100%;
          background-color: transparent;
          display: flex;
          justify-content: space-around;
          align-items: center;
          height: 60px;
          border-radius: 0;
          z-index: 20;
        }

        /* Barra roja de fondo */
        .navbar-background {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 60px;
          background-color: #E63631;
          z-index: 1;
        }

        /* Curvatura con SVG */
        .curve-notch {
          position: absolute;
          bottom: 20px;
          width: 90px;
          height: 40px;
          transition: left 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          z-index: 5;
          pointer-events: none;

        }

        .curve-notch svg {
          width: 100%;
          height: 100%;
          fill: #ffffff;
        }

        .navbar-item {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 60px;
          height: 50px;
          position: relative;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          z-index: 100;
        }

        .navbar-item.active {
          width: 60px;
          height: 60px;
          transform: translateY(-2.1rem);
          border-radius: 100%;
        }

        .navbar-item.active svg {
          transform: scale(1.2);
        }

        .navbar-item svg {
          fill: #ffffff;
          width: 24px;
          height: 24px;
          transition: transform 0.3s ease;
        }

        .follower {
          position: absolute;
          border-radius: 100%;
          width: clamp(60px, 10vw, 70px);
          height: clamp(60px, 10vw, 70px);
          border: clamp(4px, 0.8vw, 6px) solid #ffffff;
          background-color: #E63631;
          transform: translateY(-2.1rem);
          transition: left 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          z-index: 10;
          pointer-events: none;
        }

  

        @media (min-width: 481px) and (max-width: 768px) {
          .navbar-container {
            height: 75px;
          }
    
          .navbar-list {
            height: 58px;
          }

          .navbar-background {
            height: 58px;
          }

          .curve-notch {
            bottom: 18px;
          }
        }

        @media (min-width: 769px) {
          .navbar-container {
            height: 75px;
          }
        }
      </style>

      <div class="navbar-container">
        <div class="navbar-background"></div>
        <div class="curve-notch">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M 0,0 Q 50,60 100,0 Z" />
          </svg>
        </div>
        <ul class="navbar-list">
          <li class="navbar-item active" data-index="0">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </li>
          <li class="navbar-item" data-index="1">
            <svg fill="#000000" viewBox="0 -0.5 122.88 122.88" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="enable-background:new 0 0 122.88 121.87" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M97.34,0.74c0.86-0.93,2.3-0.99,3.23-0.13c0.93,0.86,0.99,2.3,0.13,3.23L81.98,24.1l-0.03,0.04 c-2.29,2.77-3.86,5.33-4.56,7.67c-0.62,2.07-0.53,3.95,0.39,5.59c0.49,0.88,0.33,1.96-0.32,2.67l0,0l-8.89,9.62 c-0.87-0.95-1.56-1.72-2.02-2.22c-0.21-0.28-0.45-0.55-0.7-0.81l-0.02,0.02c-0.12-0.13-0.25-0.25-0.38-0.37l7.6-8.23 c-0.89-2.38-0.88-4.91-0.06-7.6c0.88-2.92,2.75-6.03,5.44-9.27c0.06-0.08,0.11-0.16,0.18-0.23L97.32,0.72L97.34,0.74L97.34,0.74z M57.13,55.01c-0.84-0.94-0.76-2.39,0.18-3.23c0.94-0.84,2.39-0.76,3.23,0.18c9.41,10.54,38.5,41.73,46.56,53.39 c10.63,15.05-5.83,19.79-11.29,14.31c-13.64-13.19-42.6-46.82-55.33-61.08c-4.58,1.94-9.03,2.24-13.5,0.96 c-4.81-1.37-9.52-4.58-14.3-9.51l-0.06-0.06c-3.64-3.84-6.49-7.63-8.55-11.38c-2.11-3.86-3.4-7.68-3.86-11.47 c-0.49-4.08-0.11-7.88,0.99-11.25c1.29-3.96,3.58-7.31,6.58-9.8c3.02-2.5,6.73-4.12,10.87-4.62c3.44-0.41,7.19-0.06,11.07,1.21 c5.37,1.75,11.63,6.1,16.82,11.68c3.83,4.11,7.11,8.92,9.06,13.87c2.03,5.16,2.65,10.5,1.02,15.5c-0.96,2.96-2.7,5.74-5.4,8.25 c-0.93,0.86-2.37,0.8-3.23-0.12c-0.86-0.93-0.8-2.37,0.12-3.23c2.09-1.95,3.43-4.08,4.16-6.33c1.26-3.87,0.73-8.16-0.93-12.38 c-1.74-4.42-4.69-8.74-8.15-12.45c-4.68-5.02-10.23-8.91-14.91-10.44c-3.21-1.04-6.28-1.34-9.09-1c-3.26,0.4-6.18,1.65-8.51,3.6 c-2.34,1.95-4.13,4.58-5.16,7.71c-0.89,2.73-1.2,5.87-0.79,9.26c0.39,3.2,1.5,6.47,3.32,9.81c1.91,3.43,4.53,6.9,7.9,10.45 l0.02,0.03c4.22,4.35,8.27,7.15,12.28,8.29c3.79,1.08,7.65,0.66,11.68-1.35c0.92-0.53,2.11-0.35,2.84,0.47 c12.42,13.91,42.63,48.92,56.01,61.89c5.81,2.37,9.03-0.55,6.25-5.7C100.7,102.43,63.5,62.17,57.13,55.01L57.13,55.01L57.13,55.01z M45.07,75.12l-29.16,31.55c-0.06,0.06-0.11,0.12-0.18,0.18c-4.26,4.6,3.28,11.3,7.96,6.82l28.32-30.65l3.04,3.45l-28.1,30.41l0,0 c-0.06,0.07-0.12,0.13-0.2,0.2c-1.68,1.41-3.37,2.33-5.08,2.71c-1.76,0.4-3.49,0.22-5.15-0.56c-0.28-0.11-0.54-0.25-0.77-0.46 l-4.03-3.73l0,0c-0.06-0.06-0.12-0.11-0.18-0.18c-1.56-1.8-2.3-3.72-2.1-5.75c0.19-1.92,1.21-3.79,3.14-5.59l29.44-31.86 L45.07,75.12L45.07,75.12z M75.63,57.46l1.73-1.87c0.86-0.93,2.31-0.99,3.23-0.13s0.99,2.3,0.13,3.23l-2,2.16L75.63,57.46 L75.63,57.46z M104.45,7.43c0.86-0.93,2.3-0.99,3.23-0.13c0.93,0.86,0.99,2.3,0.13,3.23L91.4,28.3c-0.86,0.93-2.3,0.99-3.23,0.13 c-0.93-0.86-0.99-2.3-0.13-3.23L104.45,7.43L104.45,7.43L104.45,7.43z M111.55,14c0.86-0.93,2.3-0.99,3.23-0.13 c0.93,0.86,0.99,2.3,0.13,3.23L98.51,34.86c-0.86,0.93-2.3,0.99-3.23,0.13c-0.93-0.86-0.99-2.3-0.13-3.23L111.55,14L111.55,14 L111.55,14z M118.91,20.83c0.86-0.93,2.3-0.99,3.23-0.13c0.93,0.86,0.99,2.31,0.13,3.23L103.55,44.2c-0.07,0.07-0.14,0.13-0.21,0.2 c-4.26,4.1-8.33,6.47-12.22,7.14c-4.22,0.73-8.09-0.47-11.64-3.57c-0.95-0.83-1.04-2.28-0.22-3.22c0.83-0.95,2.28-1.04,3.22-0.22 c2.45,2.14,5.07,2.98,7.84,2.49c2.98-0.51,6.26-2.48,9.84-5.93l0.02-0.02l18.71-20.25L118.91,20.83L118.91,20.83z"></path> </g> </g></svg>
          </li>
          <li class="navbar-item" data-index="2">
            <svg fill="#000000" viewBox="0 -15.43 122.88 122.88" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="enable-background:new 0 0 122.88 92.02" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css">  .st0{fill-rule:evenodd;clip-rule:evenodd;}  </style> <g> <path class="st0" d="M10.17,34.23c-10.98-5.58-9.72-11.8,1.31-11.15l2.47,4.63l5.09-15.83C21.04,5.65,24.37,0,30.9,0H96 c6.53,0,10.29,5.54,11.87,11.87l3.82,15.35l2.2-4.14c11.34-0.66,12.35,5.93,0.35,11.62l1.95,2.99c7.89,8.11,7.15,22.45,5.92,42.48 v8.14c0,2.04-1.67,3.71-3.71,3.71h-15.83c-2.04,0-3.71-1.67-3.71-3.71v-4.54H24.04v4.54c0,2.04-1.67,3.71-3.71,3.71H4.5 c-2.04,0-3.71-1.67-3.71-3.71V78.2c0-0.2,0.02-0.39,0.04-0.58C-0.37,62.25-2.06,42.15,10.17,34.23L10.17,34.23z M30.38,58.7 l-14.06-1.77c-3.32-0.37-4.21,1.03-3.08,3.89l1.52,3.69c0.49,0.95,1.14,1.64,1.9,2.12c0.89,0.55,1.96,0.82,3.15,0.87l12.54,0.1 c3.03-0.01,4.34-1.22,3.39-4C34.96,60.99,33.18,59.35,30.38,58.7L30.38,58.7z M54.38,52.79h14.4c0.85,0,1.55,0.7,1.55,1.55l0,0 c0,0.85-0.7,1.55-1.55,1.55h-14.4c-0.85,0-1.55-0.7-1.55-1.55l0,0C52.82,53.49,53.52,52.79,54.38,52.79L54.38,52.79z M89.96,73.15 h14.4c0.85,0,1.55,0.7,1.55,1.55l0,0c0,0.85-0.7,1.55-1.55,1.55h-14.4c-0.85,0-1.55-0.7-1.55-1.55l0,0 C88.41,73.85,89.1,73.15,89.96,73.15L89.96,73.15z M92.5,58.7l14.06-1.77c3.32-0.37,4.21,1.03,3.08,3.89l-1.52,3.69 c-0.49,0.95-1.14,1.64-1.9,2.12c-0.89,0.55-1.96,0.82-3.15,0.87l-12.54,0.1c-3.03-0.01-4.34-1.22-3.39-4 C87.92,60.99,89.7,59.35,92.5,58.7L92.5,58.7z M18.41,73.15h14.4c0.85,0,1.55,0.7,1.55,1.55l0,0c0,0.85-0.7,1.55-1.55,1.55h-14.4 c-0.85,0-1.55-0.7-1.55-1.55l0,0C16.86,73.85,17.56,73.15,18.41,73.15L18.41,73.15z M19.23,31.2h86.82l-3.83-15.92 c-1.05-4.85-4.07-9.05-9.05-9.05H33.06c-4.97,0-7.52,4.31-9.05,9.05L19.23,31.2v0.75V31.2L19.23,31.2z"></path> </g> </g></svg>
          </li>
          <div class="follower"></div>
        </ul>
      </div>
    `;
  }

  setupEventListeners() {
    const items = this.shadowRoot.querySelectorAll('.navbar-item');
    
    items.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        this.setActiveItem(index);
        
        this.dispatchEvent(new CustomEvent('navbar-change', {
          detail: { index, section: this.getSectionName(index) },
          bubbles: true,
          composed: true
        }));
      });
    });

    window.addEventListener('resize', () => this.updateFollowerPosition());
  }

  setActiveItem(index) {
    const items = this.shadowRoot.querySelectorAll('.navbar-item');
    
    items.forEach(item => item.classList.remove('active'));
    items[index].classList.add('active');
    
    this.activeIndex = index;
    this.updateFollowerPosition();
  }

  updateFollowerPosition() {
    const follower = this.shadowRoot.querySelector('.follower');
    const curveNotch = this.shadowRoot.querySelector('.curve-notch');
    const activeItem = this.shadowRoot.querySelector('.navbar-item.active');
    const container = this.shadowRoot.querySelector('.navbar-list');
    
    if (follower && curveNotch && activeItem && container) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      
      const itemCenter = itemRect.left - containerRect.left + (itemRect.width / 2);
      const followerOffset = follower.offsetWidth / 2;
      const notchOffset = curveNotch.offsetWidth / 2;
      
      follower.style.left = `${itemCenter - followerOffset}px`;
      curveNotch.style.left = `${itemCenter - notchOffset}px`;
    }
  }

  getSectionName(index) {
    const sections = ['home', 'food', 'drive'];
    return sections[index] || 'home';
  }
}

customElements.define('bottom-navbar', BottomNavbar);