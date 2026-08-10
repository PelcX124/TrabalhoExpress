# Respostas

## 1. Status Codes

### 200 OK
Indica que a requisição foi processada com sucesso. É utilizado, por exemplo, em um GET que retorna uma música.

### 201 Created
Indica que um novo recurso foi criado. É utilizado após um POST que cria uma música.

### 400 Bad Request
Indica que a requisição possui dados inválidos ou incompletos. Por exemplo, quando o POST não recebe nome ou artista.

### 404 Not Found
Indica que o recurso solicitado não foi encontrado. Por exemplo, quando tentamos buscar uma música com um ID inexistente.

### 500 Internal Server Error
Indica que ocorreu um erro interno inesperado no servidor.


## 2. Content-Type

O Content-Type é um cabeçalho HTTP que informa ao cliente qual é o tipo do conteúdo enviado na resposta.

Quando utilizamos res.json(), o Express envia o conteúdo como application/json.

Quando utilizamos res.send() com uma string HTML, o Express pode identificar o conteúdo como text/html.

Essa informação é importante porque permite ao cliente interpretar corretamente os dados recebidos.


## 3. DAO e Persistência

DAO significa Data Access Object. É um padrão que separa a lógica de acesso aos dados da lógica das rotas.

As rotas não precisam saber como os dados são armazenados. Elas apenas solicitam operações ao DAO.

Isso facilita a substituição da forma de armazenamento. Atualmente os dados ficam em um array em memória, mas futuramente o DAO poderia utilizar um banco PostgreSQL sem que as rotas precisassem ser reescritas.

Como o array está somente na memória, todos os dados são perdidos quando o servidor é reiniciado.

Para manter os dados após uma reinicialização, seria necessário substituir o armazenamento em memória por algum sistema persistente, como um banco de dados.


## 4. Singleton

O DAO exporta uma única instância da classe:

    module.exports = new MusicaDAO();

Dessa forma, os arquivos que importarem o DAO utilizam o mesmo objeto e, consequentemente, o mesmo array de músicas.

Se cada arquivo criasse seu próprio new MusicaDAO(), cada instância teria seu próprio array. Dessa forma, as músicas adicionadas em uma instância não apareceriam nas outras.


## 5. PUT, POST e PATCH

POST normalmente é utilizado para criar um novo recurso.

PUT é utilizado para substituir ou atualizar um recurso identificado por uma URL específica.

PATCH é utilizado para realizar uma alteração parcial em um recurso.

Se quisermos alterar somente o artista de uma música sem enviar novamente o nome, PATCH é semanticamente mais adequado.