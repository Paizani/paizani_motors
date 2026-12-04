PAIZANI MOTORS — PROJETO PARA VISUAL STUDIO CODE
================================================

COMO ABRIR
1. Extraia o arquivo ZIP em uma pasta.
2. Abra o Visual Studio Code.
3. Clique em Arquivo > Abrir Pasta e selecione "paizani_motors".
4. Instale a extensão "Live Server" (Ritwick Dey), se ainda não tiver.
5. Clique com o botão direito em index.html e escolha "Open with Live Server".
6. Mantenha a internet ativa: fontes, imagens e Three.js são carregados por CDN.

ESTRUTURA
paizani_motors/
  index.html
  css/
    style.css
  js/
    script.js
  README.txt

RECURSOS
- Catálogo demonstrativo de veículos com pesquisa, filtros e ordenação.
- Catálogo demonstrativo de peças com categorias, pesquisa e filtros.
- Marcas automotivas em uma grade expansível.
- Visualizador 3D interativo em Three.js: arrastar para girar e scroll para zoom.
- Favoritos salvos no localStorage.
- Lista de interesse/carrinho salvo no localStorage.
- Detalhes de veículos e peças em janelas modais.
- Links de consulta pelo WhatsApp.
- Layout responsivo para desktop, tablet e celular.

PERSONALIZAÇÃO IMPORTANTE
1. Abra js/script.js.
2. Altere WHATSAPP_NUMBER para seu número real, incluindo 55 + DDD + número.
3. Edite os arrays "vehicles" e "parts" para cadastrar produtos reais.
4. Atualize fotos, preços, especificações, marcas e compatibilidade.

SOBRE O 3D
O visualizador atual constrói um carro estilizado em 3D usando geometria Three.js.
Ele permite rotação e zoom, mas não representa fielmente um modelo comercial específico.
Para exibir cada carro real em 3D, obtenha um arquivo .glb/.gltf licenciado para aquele
modelo e integre-o ao visualizador com GLTFLoader. Os arquivos 3D devem ter licença
adequada e ser otimizados para web.

IMPORTANTE
Este é um protótipo de catálogo, não uma loja transacional. Os preços e itens são
demonstrativos. Confirme estoque, preço, aplicação e compatibilidade antes de anunciar
ou vender. Não anuncie "todas as peças/todos os carros" como catálogo completo: o
mercado é muito amplo e os dados precisam ser cadastrados e atualizados.
