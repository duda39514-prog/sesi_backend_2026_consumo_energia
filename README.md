# Gestão de Consumo Desafio 03

## Contextualização:
O SESI precisa de um sistema para registrar equipamentos ou locais e acompanhar o consumo energético, identificando possíveis desperdícios.

## Tecnologias: 
- Node.js
- JavaScript
- MySql
- Draw.io

## Passo a Passo de como testar:
1.Preparar o banco: Execute o conteúdo do script.sql no seu cliente MySQL (substitua a função password() por texto plano caso ocorra erro na versão atual do MySQL).

2.Configurar a conexão: Verifique/crie o arquivo de conexão com o banco (src/config/db.js) utilizando o driver mysql2/promise.

3.Iniciar o servidor: No terminal, na pasta raiz, execute npm install para instalar as dependências e depois npm run dev para iniciar o servidor na porta 3000.

4.Testar as rotas: Utilize ferramentas como Postman, Insomnia ou Thunder Client para validar os endpoints de usuários (/usuarios/listar, /usuarios/cadastrar, etc.) e consumo (/consumo/listar, /consumo/cadastrar).

## Testes:
![print](./Captura_de_tela_2026-12-01_104719.png)
![print](./Captura_de_tela_2026-12-01_104820.png)
![print](./Captura_de_tela_2026-12-01_104719.png)
![print](./Captura_de_tela_2026-12-01_104745.png)

## Diagrama: 
![print](./der_energia.png)
