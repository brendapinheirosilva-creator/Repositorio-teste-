# Repositorio-teste-
Trabalho Alura 
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diário do Direito Criminal</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <div class="container">
            <h1>Defesa & Justiça</h1>
            <p>Explorando o universo do Direito Criminal</p>
        </div>
    </header>

    <main class="container">
        <section class="posts">
            <article class="post">
                <h2>O Dia a Dia de um Advogado Criminalista</h2>
                <p class="meta">Postado em 9 de Julho de 2026 por Dr. Lucas Silva</p>
                <p>A rotina no Direito Criminal é intensa e dinâmica. Longe dos clichês de cinema, o trabalho envolve muita leitura de processos, visitas a unidades prisionais, audiências de custódia e uma análise minuciosa de provas. Garantir o amplo direito de defesa e o cumprimento da lei é o pilar dessa profissão.</p>
                <button class="like-btn" onclick="toggleLike(this)">❤️ Curtir (<span class="like-count">0</span>)</button>
            </article>

            <article class="post">
                <h2>As Principais Áreas de Atuação na Esfera Penal</h2>
                <p class="meta">Postado em 8 de Julho de 2026 por Dra. Mariana Costa</p>
                <p>Quem segue a carreira criminal não precisa se limitar à advocacia privada. É possível atuar na Defensoria Pública, no Ministério Público (como Promotor de Justiça), na Magistratura (como Juiz Criminal) ou na carreira policial (como Delegado). Cada caminho exige vocação e muita preparação para concursos públicos.</p>
                <button class="like-btn" onclick="toggleLike(this)">❤️ Curtir (<span class="like-count">0</span>)</button>
            </article>
        </section>

        <aside class="sidebar">
            <h3>Deixe suas Dúvidas</h3>
            <form id="comment-form">
                <input type="text" id="user-name" placeholder="Seu nome" required>
                <textarea id="user-comment" placeholder="Sua pergunta ou comentário sobre a profissão..." required></textarea>
                <button type="submit">Enviar</button>
            </form>

            <div class="comments-section">
                <h3>Comentários da Comunidade</h3>
                <ul id="comments-list">
                    </ul>
            </div>
        </aside>
    </main>

    <footer>
        <p>&copy; 2026 Blog Direito Criminal. Desenvolvido para fins educacionais.</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>