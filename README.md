# Video Capture

Aplicativo mobile desenvolvido com **React Native** e **Expo** para gravar, reproduzir, salvar e compartilhar vídeos diretamente pelo dispositivo.

---

## Sobre a aplicação

O **Video Capture** permite ao usuário gravar vídeos usando a câmera do dispositivo com duração máxima de 60 segundos. Após a gravação, o vídeo pode ser:

- **Reproduzido** com controles nativos
- **Salvo** na galeria/biblioteca de mídia do dispositivo
- **Compartilhado** via aplicativos externos (WhatsApp, e-mail, etc.)
- **Descartado** para iniciar uma nova gravação

O app solicita as permissões necessárias de câmera, microfone e biblioteca de mídia na inicialização.

---

## Estrutura do projeto

```
app-video_camera/
├── App.tsx                          # Componente raiz: estado, permissões e lógica de gravação
├── app.json                         # Configurações Expo (nome, ícone, splash screen)
├── babel.config.js                  # Configuração Babel com preset Expo
├── package.json                     # Dependências e scripts
├── assets/                          # Ícones e imagens do app
└── src/
    └── components/
        ├── CameraView/
        │   ├── index.tsx            # UI da câmera com botão Gravar/Parar
        │   ├── props.ts             # Interface de props do componente
        │   └── styles.ts            # Estilos do componente
        └── VideoPlayer/
            ├── index.tsx            # UI do player com botões Share/Save/Discard
            ├── props.ts             # Interface de props do componente
            └── styles.ts            # Estilos do componente
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Dispositivo físico ou emulador (Android/iOS) com suporte a câmera

---

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd app-video_camera

# Instale as dependências
npm install
```

---

## Como executar

```bash
# Iniciar o servidor de desenvolvimento (Expo Go)
npm start

# Rodar diretamente no Android
npm run android

# Rodar diretamente no iOS
npm run ios

# Rodar na web
npm run web
```

Escaneie o QR code com o aplicativo **Expo Go** no seu celular, ou use um emulador configurado.

---

## Dependências

### Produção

| Pacote | Versão | Finalidade |
|---|---|---|
| `expo` | `^54.0.34` | Framework base para apps React Native |
| `expo-camera` | `~17.0.10` | Acesso à câmera e gravação de vídeo |
| `expo-av` | `~16.0.8` | Reprodução de áudio e vídeo (`<Video>`) |
| `expo-media-library` | `~18.2.1` | Salvar vídeos na galeria do dispositivo |
| `expo-sharing` | `~14.0.8` | Compartilhar arquivos via apps externos |
| `expo-status-bar` | `~3.0.9` | Controle da barra de status |
| `react` | `19.1.0` | Biblioteca React |
| `react-native` | `0.81.5` | Framework React Native |

### Desenvolvimento

| Pacote | Versão | Finalidade |
|---|---|---|
| `@babel/core` | `^7.20.0` | Compilador JavaScript |
| `@types/react` | `~19.1.10` | Tipos TypeScript para React |
| `babel-preset-expo` | `~54.0.10` | Preset Babel para projetos Expo |
| `typescript` | `~5.9.2` | Suporte a TypeScript |

---

## Permissões necessárias

O app solicita automaticamente as seguintes permissões no primeiro uso:

- **Camera** — para capturar o vídeo
- **Microphone** — para capturar o áudio durante a gravação
- **Media Library** — para salvar o vídeo na galeria do dispositivo

---

## Fluxo da aplicação

```
Inicialização
     │
     ▼
Solicita permissões (câmera, microfone, biblioteca)
     │
     ├─ Permissão negada → Exibe mensagem de erro
     │
     └─ Permissão concedida
          │
          ▼
     Tela da Câmera
          │
     [Pressiona "Start Record"]
          │
          ▼
     Gravando... (máx. 60s)
          │
     [Pressiona "Stop Recording"]
          │
          ▼
     Tela do Player de Vídeo
          │
     ┌────┼────┐
     │    │    │
  Share  Save  Discard
                  │
                  ▼
           Volta para a Câmera
```

---

## Tecnologias utilizadas

- **React Native** — desenvolvimento mobile multiplataforma
- **Expo** — plataforma de desenvolvimento e build
- **TypeScript** — tipagem estática
- **expo-camera** — gravação de vídeo
- **expo-av** — reprodução de vídeo
- **expo-media-library** — integração com galeria
- **expo-sharing** — compartilhamento de arquivos

---

## Projeto desenvolvido na DIO

Este projeto foi desenvolvido como parte dos projetos práticos da plataforma [DIO (Digital Innovation One)](https://www.dio.me/).
