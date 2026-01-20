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
                padding: 20px;
            }
        </style>
    </head>
    <body>
        <h2>
        esse site foi criado pra nada então se alguém te enviou essa pessoa não tem oq fazer 
        e acha que você também não tem por isso te enviou o link.
        </h2>
    </body>
    </html>
    `;

    const novaAba = window.open();
    novaAba.document.write(texto);
    novaAba.document.close();
}
