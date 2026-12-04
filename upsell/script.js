/* Para integração nativa de one-click upsell, substitua continueTo()
 * pelo SDK oficial da plataforma, com confirmação e tratamento de erro.
 * Este modelo não cobra, não confirma pagamento e não modifica pedidos.
 */
(() => {
  const status = document.getElementById('action-status');
  function continueTo(action) {
    const config = window.UPSELL_CONFIG || {};
    const destination = action === 'accept' ? config.acceptUrl : config.declineUrl;
    if (!destination) {
      status.textContent = 'Prévia: este botão será conectado ao checkout antes da publicação.';
      status.hidden = false;
      return;
    }
    try {
      const url = new URL(destination, window.location.href);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid URL');
      window.location.assign(url.href);
    } catch {
      status.textContent = 'Não foi possível continuar. Tente novamente em instantes.';
      status.hidden = false;
    }
  }
  document.getElementById('accept').addEventListener('click', () => continueTo('accept'));
  document.getElementById('decline').addEventListener('click', () => continueTo('decline'));
})();
