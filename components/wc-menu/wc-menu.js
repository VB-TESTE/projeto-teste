class WcMenu extends HTMLElement {
    async connectedCallback() {
        try {
            // Busca o arquivo HTML na pasta 'components' a partir da raiz do servidor
            const response = await fetch('components/wc-menu/wc-menu.html');
            
            if (!response.ok) {
                throw new Error(`Erro ao carregar o template: ${response.status}`);
            }

            const html = await response.text();

            // Injeta o HTML retornado no próprio componente
            this.innerHTML = html;
        } catch (error) {
            console.error('Erro ao inicializar o componente wc-ola-mundo:', error);
        }
    }
}

// Registra o Custom Element no navegador
customElements.define('wc-menu', WcMenu);