document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('perfil-form');
    const resultadoContainer = document.getElementById('resultado-container');

    // A função 'reverseScore' não é mais necessária nesta nova lógica,
    // pois vamos pontuar os quadrantes diretamente.

    // Se o formulário existe na página atual, adiciona o listener de submit
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); //evita de recarregar a pagina

            const formData = new FormData(form); //objeto formdata

            // --- NOVA LÓGICA DE PONTUAÇÃO PONDERADA ---
            
            // Obter valores de TODAS as 12 questões (valor de 1 a 5)
            const q1 = parseInt(formData.get('q1'));
            const q2 = parseInt(formData.get('q2'));
            const q3 = parseInt(formData.get('q3'));
            const q4 = parseInt(formData.get('q4'));
            const q5 = parseInt(formData.get('q5'));
            const q6 = parseInt(formData.get('q6'));
            const q7 = parseInt(formData.get('q7'));
            const q8 = parseInt(formData.get('q8'));
            const q9 = parseInt(formData.get('q9'));
            const q10 = parseInt(formData.get('q10'));
            const q11 = parseInt(formData.get('q11'));
            const q12 = parseInt(formData.get('q12'));

            // Em vez de dois eixos, calculamos uma pontuação direta para
            // cada um dos 4 quadrantes. O quadrante com a maior pontuação vence.

            let scoreQ1 = 0; // Alta Atitude, Baixo Preparo ("Inaduo Motivado")
            let scoreQ2 = 0; // Baixa Atitude, Baixo Preparo ("O limitado Frustrado")
            let scoreQ3 = 0; // Baixa Atitude, Alto Preparo ("O Capaz Inseguro")
            let scoreQ4 = 0; // Alta Atitude, Alto Preparo ("Realizador independente")

            // Ponderação das Questões 1-8 (Perguntas de Eixo)
            // Cada resposta (1-5) adiciona pontos ao(s) quadrante(s) correspondente(s).

            // Atitude Positiva (q1, q2) -> Pontua para Q1 (Alta Atitude) e Q4 (Alta Atitude)
            scoreQ1 += q1; scoreQ4 += q1; // q1: Vê desafios como oportunidades
            scoreQ1 += q2; scoreQ4 += q2; // q2: Entusiasmado para aprender

            // Atitude Negativa (q3, q4) -> Pontua para Q2 (Baixa Atitude) e Q3 (Baixa Atitude)
            scoreQ2 += q3; scoreQ3 += q3; // q3: Hesita em tomar decisões
            scoreQ2 += q4; scoreQ3 += q4; // q4: Sente-se frustrado/desmotivado

            // Preparo Negativo (q5, q6) -> Pontua para Q1 (Baixo Preparo) e Q2 (Baixo Preparo)
            scoreQ1 += q5; scoreQ2 += q5; // q5: Falta conhecimento técnico
            scoreQ1 += q6; scoreQ2 += q6; // q6: Não se sente totalmente preparado

            // Preparo Positivo (q7, q8) -> Pontua para Q3 (Alto Preparo) e Q4 (Alto Preparo)
            scoreQ3 += q7; scoreQ4 += q7; // q7: Possui as habilidades necessárias
            scoreQ3 += q8; scoreQ4 += q8; // q8: Domina completamente

            // Ponderação das Questões 9-12 (Perguntas de Perfil Específico)
            // Estas perguntas são indicadores fortes e recebem um PESO MAIOR (ex: * 2)

            // q9: "energia alta, falta de preparo" -> Descrição EXATA do Q1
            scoreQ1 += (q9 * 2);

            // q10: "falta de atitude, com conhecimento" -> Descrição EXATA do Q3
            scoreQ3 += (q10 * 2);

            // q11: "entrega o básico" -> Típico de Q1 (não pode ir além), Q2 (desmotivado/incapaz) ou Q3 (desmotivado)
            // Não pontua para Q4 (que supera expectativas).
            scoreQ1 += q11;
            scoreQ2 += q11;
            scoreQ3 += q11;

            // q12: "supera expectativas, autonomia" -> Descrição EXATA do Q4
            scoreQ4 += (q12 * 2);

            // --- FIM DA NOVA LÓGICA ---

            // Agora, encontramos o quadrante com a maior pontuação total
            const scores = {
                Q1: scoreQ1,
                Q2: scoreQ2,
                Q3: scoreQ3,
                Q4: scoreQ4
            };

            // Encontra a chave (ex: 'Q3') que tem o maior valor (a maior pontuação)
            const quadrante = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
            
            // Redirecionar para a página de resultado com o quadrante na URL
            // (Esta parte é a mesma de antes)
            window.location.href = `resultado.html?quadrante=${quadrante}`;
        });
    }

    // Se o container de resultado existe, popule os dados
    // (Esta parte do código permanece IDÊNTICA, pois ela já
    // espera receber o quadrante pela URL)
    if (resultadoContainer) {
        const params = new URLSearchParams(window.location.search);
        const quadrante = params.get('quadrante');

        const perfis = {
            'Q1': {
                titulo: 'Inaduo Motivado',
                subtitulo: 'Alta Atitude, Baixo Preparo',
                descricao: 'Você tem uma atitude excelente e muita motivação, mas pode precisar desenvolver mais suas habilidades técnicas e conhecimento. Sua energia é contagiante e você está no caminho certo para se tornar uma estrela.',
                lideranca: 'Um líder que atue como mentor, oferecendo treinamento, orientação e oportunidades para ganhar experiência prática. Feedbacks construtivos e direcionamento são essenciais.'
            },
            'Q2': {
                titulo: 'O limitado Frustrado',
                subtitulo: 'Baixa Atitude, Baixo Preparo',
                descricao: 'Você pode estar se sentindo desmotivado ou sobrecarregado, e talvez precise de mais suporte tanto em habilidades quanto em motivação. É um momento de reflexão para realinhar seus objetivos e buscar o apoio necessário.',
                lideranca: 'Um líder diretivo e encorajador, que possa definir metas claras e pequenas, oferecer treinamento básico e reconhecer cada progresso para reconstruir a confiança e o engajamento.'
            },
            'Q3': {
                titulo: 'O Capaz Inseguro',
                subtitulo: 'Baixa Atitude, Alto Preparo',
                descricao: 'Você tem as habilidades e o conhecimento necessários, mas algo está minando sua motivação ou confiança. Talvez você não se sinta desafiado, reconhecido ou alinhado com a cultura da equipe.',
                lideranca: 'Um líder que inspire e delegue, oferecendo autonomia, novos desafios e reconhecimento pelo seu trabalho. O foco é reacender sua paixão e confiança em suas próprias capacidades.'
            },
            'Q4': {
                titulo: 'Realizador independente',
                subtitulo: 'Alta Atitude, Alto Preparo',
                descricao: 'Você é um profissional exemplar, combinando excelente atitude com um alto nível de habilidade e conhecimento. Você entrega resultados consistentes e é uma referência para a equipe.',
                lideranca: 'Um líder que saiba delegar e dar autonomia. Ele deve atuar como um parceiro estratégico, oferecendo desafios que expandam ainda mais suas capacidades e oportunidades de liderança.'
            }
        };

        const perfilSelecionado = perfis[quadrante] || {
            titulo: 'Resultado não encontrado',
            subtitulo: '',
            descricao: 'Por favor, refaça o teste para obter seu perfil.',
            lideranca: ''
        };

        document.getElementById('titulo-perfil').textContent = perfilSelecionado.titulo;
        document.getElementById('subtitulo-perfil').textContent = perfilSelecionado.subtitulo;
        document.getElementById('descricao-perfil').textContent = perfilSelecionado.descricao;
        document.getElementById('lideranca-ideal').textContent = perfilSelecionado.lideranca;
    }
});