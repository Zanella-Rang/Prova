# 🫧 Nível de Bolha

Aplicativo mobile que transforma o seu celular em um **nível de bolha** de verdade, usando os sensores de movimento do aparelho.

---

## 📱 Sobre o projeto

O **Nível de Bolha** é um app desenvolvido em **React Native (Expo)** que utiliza o **acelerômetro** do smartphone para medir a inclinação do aparelho em tempo real. Assim como uma ferramenta de nível física (daquelas usadas por pedreiros e marceneiros), o app exibe uma bolha que se desloca conforme a superfície está mais ou menos reta.

Diferente de aplicativos comuns baseados em cadastros e listas, este projeto explora o **hardware do dispositivo**, entregando uma ferramenta prática e funcional.

## 🎯 Utilidade

O app resolve um problema real e cotidiano: **verificar se uma superfície está nivelada**. Pode ser usado para:

- Pendurar quadros, prateleiras e TVs de forma alinhada
- Verificar se uma mesa, móvel ou eletrodoméstico está reto
- Conferir o nivelamento em pequenos trabalhos de montagem e marcenaria
- Qualquer situação em que você precisaria de um nível e não tem um por perto

Ou seja, substitui uma ferramenta física que nem sempre está à mão.

## ⚙️ Como funciona

O smartphone possui um sensor chamado **acelerômetro**, capaz de medir a força da gravidade em três eixos (X, Y e Z). Quando o aparelho está perfeitamente deitado e nivelado, a gravidade atua praticamente só no eixo Z.

Ao inclinar o celular, parte dessa força passa a ser distribuída entre os eixos X e Y. O app lê esses valores, calcula o **ângulo de inclinação** (usando trigonometria) e converte o resultado na **posição da bolha** na tela e no **valor em graus** exibido.

Para que a leitura fique estável e sem "tremedeira", é aplicado um **filtro de suavização** sobre os dados do sensor.

## ✨ Funcionalidades

- **Nível circular (bullseye):** bolha central que se move em duas direções, ideal para superfícies horizontais.
- **Leitura em graus:** exibe a inclinação exata nos eixos X e Y, atualizando em tempo real.
- **Indicador de nivelado:** a bolha fica **verde** e o celular **vibra** quando a superfície atinge o nível (dentro de uma margem de tolerância).
- **Calibração (zerar):** permite definir a posição atual como referência, útil para superfícies que não são perfeitamente planas.
- **Feedback tátil:** vibração ao atingir o nível, usando o motor de vibração do aparelho.

## 🛠️ Tecnologias utilizadas

- **React Native** — framework para desenvolvimento mobile
- **Expo (SDK 54)** — plataforma e ferramentas para apps React Native
- **expo-sensors** — acesso ao acelerômetro do dispositivo
- **expo-haptics** — feedback de vibração

## 🚀 Como rodar o projeto

**Pré-requisitos:** Node.js instalado e o app **Expo Go (SDK 54)** no celular.

```bash
# 1. Instalar as dependências do projeto
npm install

# 2. Instalar os pacotes de sensores (versões compatíveis com a SDK 54)
npx expo install expo-sensors expo-haptics

# 3. Iniciar o servidor de desenvolvimento
npx expo start
```

Depois, escaneie o **QR Code** exibido no terminal usando o app **Expo Go** no seu celular.

## 📂 Estrutura do projeto

```
NivelDeBolha/
├── App.js          # Tela principal e toda a lógica do nível
├── app.json        # Configurações do Expo
├── package.json    # Dependências do projeto
└── assets/         # Ícones e imagens
```

## 👤 Autor

Projeto desenvolvido para fins acadêmicos.