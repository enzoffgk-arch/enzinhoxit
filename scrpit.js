function mensagem() {
    const texto = `
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Enzinhoxit</title>
        <style>
            body {
                background-color: #020617;
                color: #e5e7eb;
                font-family: Arial, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                text-align: center;
                padding: 40px;
            }

            h1 {
                font-size: 40px;
                line-height: 1.5;
                max-width: 900px;
            }
        </style>
    </head>
    <body>
        <h1>
            Esse site foi criado pra nada, então se alguém te enviou,
            essa pessoa não tem o que fazer e acha que você também não tem,
            por isso te enviou o link.
        </h1>
    </body>
    </html>
    `;

    const novaAba = window.open();
    novaAba.document.write(texto);
    novaAba.document.close();
}
}
