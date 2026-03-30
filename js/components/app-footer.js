class AppFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        // Verifica se é a versão compacta (geralmente usada nas políticas de privacidade)
        const isCompact = this.getAttribute('compact') === 'true';
        // Obtém o ano atual dinamicamente
        const currentYear = new Date().getFullYear();

        if (isCompact) {
            this.innerHTML = `
                <footer class="footer">
                    <div class="footer-bottom" style="border-top:none; margin-top: -2rem; font-size: 0.85rem; letter-spacing: 0.5px;">
                        <p style="text-transform: uppercase;">COPYRIGHT ${currentYear} - HIGIENIZAÇÃO & DETALHES | TODOS OS DIREITOS RESERVADOS | DESENVOLVIDO POR: <a href="https://www.instagram.com/alcantaradigital_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" style="color: inherit; text-decoration: none;"><strong>ALCANTARA DIGITAL</strong></a></p>
                        <p style="margin-top: 10px;"><a href="index.html" style="text-decoration: underline; text-transform: none; color: inherit;">Voltar ao Início da Página</a></p>
                    </div>
                </footer>
            `;
        } else {
            this.innerHTML = `
                <footer class="footer">
                    <div class="container footer-grid">
                        <div class="footer-info">
                            <h3>Higienização <span class="highlight-green">& Detalhes</span></h3>
                            <p>Nossa missão é transformar ambientes através do cuidado meticuloso e da limpeza profunda dos estofados. Garantimos sua satisfação.</p>
                        </div>
                        <div class="footer-links">
                            <h4>Links Rápidos</h4>
                            <ul>
                                <li><a href="index.html#home">Início</a></li>
                                <li><a href="index.html#services">Serviços</a></li>
                                <li><a href="index.html#benefits">Vantagens</a></li>
                            </ul>
                        </div>
                        <div class="footer-contact">
                            <h4>Contato e Redes</h4>
                            <ul>
                                <li><a href="https://wa.me/5511940010656" target="_blank"><i class="fab fa-whatsapp"></i> (11) 94001-0656</a></li>
                                <li><a href="https://www.instagram.com/higienizacaoedetalhes?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank"><i class="fab fa-instagram"></i> @higienizacaoedetalhes</a></li>
                                <li><a href="https://maps.app.goo.gl/6UG4DHuZQLr4oT947" target="_blank"><i class="fas fa-map-marker-alt"></i> Ver localização no Google</a></li>
                                <li><i class="fas fa-clock"></i> Atendimento: Seg. a Sáb. - 08h às 18h</li>
                            </ul>
                        </div>
                    </div>
                    <div class="footer-bottom" style="font-size: 0.85rem; letter-spacing: 0.5px;">
                        <p style="text-transform: uppercase;">COPYRIGHT ${currentYear} - HIGIENIZAÇÃO & DETALHES | TODOS OS DIREITOS RESERVADOS | DESENVOLVIDO POR: <a href="https://www.instagram.com/alcantaradigital_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" style="color: inherit; text-decoration: none;"><strong>ALCANTARA DIGITAL</strong></a></p>
                        <p style="margin-top: 10px;"><a href="politica-de-privacidade.html" target="_blank" style="text-decoration: underline; text-transform: none; color: inherit;">Política de Privacidade</a></p>
                    </div>
                </footer>
            `;
        }
    }
}

// Registra o Custom Element (Web Component) a nível global
customElements.define('app-footer', AppFooter);
