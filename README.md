# Comunidade Universitaria Front

## Setup do ambiente de desenvolvimento

### Ferramentas necessárias
- [Node.js][3]

### Extensões do VsCode recomendadas

-   ESLint
-   Prettier

### Ferramentas auxiliares

-   [Expo Go][1]

## Executando a aplicação

Antes de começar a desenvolver, é necessário instalar as dependências do projeto:

```
npm install
```

Com as dependências instaladas, executar o comando para iniciar o servidor de desenvolvimento:

```
npm start
```
Note que serão exibidas diversas opções no terminal de como visualizar as alterações que estão desenvolvidas no projeto. Podemos utilizar das seguintes ferramentas:

## App Expo Go
Para visualizar as mudanças, basta escanear o QR Code exibido no terminal com o aplicativo.

Observação: seu celular e notebook/PC devem estar conectados na mesma rede. A rede da PUCRS limita as funcionalidades do aplicativo, sendo talvez necessário utilizar um emulador como alternativa.


## Emulador Android
Para instalar o Android Studio, seguir as instruções deste [guia][2]. Após a instalação e configuração do dispositivo virtual, selecione a opção para abrir com o Android no terminal do Expo. Alternativamente, pode ser executado o comando:
```
npm run android
```


[1]: https://expo.dev/client
[2]: https://docs.expo.dev/workflow/android-studio-emulator/
[3]: https://nodejs.org/
