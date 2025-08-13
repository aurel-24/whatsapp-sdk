# WhatsApp Business API SDK

SDK TypeScript/JavaScript pour interagir avec l'API WhatsApp Business. Ce SDK fournit une interface typée et facile à utiliser pour envoyer différents types de messages via l'API WhatsApp Business.

## Fonctionnalités

- Envoi de messages texte
- Envoi de médias (images, vidéos, documents, audio, stickers)
- Envoi de localisation
- Envoi de contacts
- Envoi de modèles de messages (templates)
- Messages interactifs (boutons, listes, produits)
- Réactions aux messages
- Gestion des erreurs

## Installation

```bash
npm install @votre-nom/whatsapp-sdk
# ou
yarn add @votre-nom/whatsapp-sdk
```

## Configuration

Pour commencer, vous devez obtenir un jeton d'accès (token) et un ID de numéro de téléphone depuis le [Portail des développeurs Meta](https://developers.facebook.com/).

## Utilisation de base

### Initialisation du client

```typescript
import { WhatsAppClient } from '@votre-nom/whatsapp-sdk';

const client = new WhatsAppClient(
  'VOTRE_JETON_ACCES',
  'VOTRE_ID_NUMERO_TELEPHONE'
);
```

### Envoi d'un message texte

```typescript
// Envoi d'un simple message texte
const response = await client.messages.text({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  body: 'Bonjour, ceci est un test!',
  preview_url: false // optionnel, désactive l'aperçu des liens
});
```

### Envoi d'une image

```typescript
// Par ID de média
await client.messages.image({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  id: 'MEDIA_ID',
  caption: 'Voici une image' // optionnel
});

// Ou par URL
await client.messages.image({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  link: 'https://example.com/image.jpg',
  caption: 'Image depuis une URL'
});
```

### Envoi d'un document

```typescript
await client.messages.document({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  id: 'DOCUMENT_ID',
  filename: 'document.pdf', // optionnel
  caption: 'Veuillez trouver ci-joint le document' // optionnel
});
```

### Envoi d'une localisation

```typescript
await client.messages.location({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  latitude: 48.8566,
  longitude: 2.3522,
  name: 'Paris',
  address: 'Paris, France',
  url: 'https://maps.app.goo.gl/...' // optionnel
});
```

### Envoi de contacts

```typescript
await client.messages.contacts({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  contacts: [
    {
      name: {
        formatted_name: 'Jean Dupont',
        first_name: 'Jean',
        last_name: 'Dupont'
      },
      phones: [
        {
          phone: '+33612345678',
          type: 'MOBILE'
        }
      ],
      emails: [
        {
          email: 'jean.dupont@example.com',
          type: 'WORK'
        }
      ]
    }
  ]
});
```

### Messages interactifs

#### Boutons

```typescript
await client.messages.interactive({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  type: 'button',
  body: {
    text: 'Choisissez une option:'
  },
  action: {
    buttons: [
      {
        type: 'reply',
        reply: {
          id: 'btn1',
          title: 'Option 1'
        }
      },
      {
        type: 'reply',
        reply: {
          id: 'btn2',
          title: 'Option 2'
        }
      }
    ]
  }
});
```

#### Listes

```typescript
await client.messages.interactive({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  type: 'list',
  body: {
    text: 'Voici une liste d\'options:'
  },
  action: {
    button: 'Afficher les options',
    sections: [
      {
        title: 'Section 1',
        rows: [
          {
            id: 'opt1',
            title: 'Option 1',
            description: 'Description option 1'
          },
          {
            id: 'opt2',
            title: 'Option 2',
            description: 'Description option 2'
          }
        ]
      }
    ]
  }
});
```

### Utilisation des templates

```typescript
await client.messages.template({
  to: 'NUMERO_TELEPHONE_DESTINATAIRE',
  name: 'nom_du_template',
  language: {
    code: 'fr'
  },
  components: [
    {
      type: 'header',
      parameters: [
        {
          type: 'text',
          text: 'Valeur dynamique pour le header'
        }
      ]
    },
    {
      type: 'body',
      parameters: [
        {
          type: 'text',
          text: 'Valeur 1'
        },
        {
          type: 'text',
          text: 'Valeur 2'
        }
      ]
    }
  ]
});
```