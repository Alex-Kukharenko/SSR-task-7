# 📋 Feedback Board

A lightweight feedback collection app built with **Next.js 16**, **Firebase SDK**, and **Firestore**. Demonstrates Server Actions, SSR/ISR, and Firestore Security Rules.

---

## 🚀 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.6 | Framework (App Router) |
| React | 19 | UI |
| Firebase | 12 | Client SDK |
| Firebase Admin | 13 | Server SDK |
| TypeScript | 5 | Type safety |
| CSS Modules | — | Styles |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── feedback/
│   │   └── page.tsx           # /feedback page (ISR, revalidate 30s)
│   └── actions/
│       └── feedback.ts        # Server Action: submitFeedback
├── components/
│   └── feedback/
│       └── FeedbackForm/
│           ├── FeedbackForm.tsx
│           └── FeedbackForm.module.css
└── lib/
    ├── firebase/
    │   ├── client.ts          # Firebase Client Singleton
    │   └── server.ts          # Firebase Admin Singleton
    └── firestore/
        └── feedback.ts        # Firestore CRUD functions
models/
└── interfaces/
    └── feedback.interfaces.ts # TypeScript interfaces
```

---

## ✨ Key Concepts

### Singleton Pattern
Firebase App is initialized only once — both on the client and server. Subsequent calls return the existing instance.

```ts
const firebaseClient = getApps().length ? getApp() : initializeApp(config)
```

### Server Actions
The form sends data directly to the server without a separate API route. Next.js automatically creates a POST endpoint.

```tsx
<form action={submitFeedback}>
  <input name="name" />
  <textarea name="message" />
  <button type="submit">Send</button>
</form>
```

### ISR (Incremental Static Regeneration)
The `/feedback` page is cached and automatically revalidated every 30 seconds.

```ts
export const revalidate = 30
```

### Firestore Security Rules
The database is protected by rules — only reading and creating valid documents is allowed. Editing and deleting are prohibited.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/feedback-board.git
cd feedback-board
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```bash
# Firebase Client (public)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase Admin (private)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

> **Client keys** — found in Firebase Console → Project Settings → Your Apps  
> **Admin keys** — found in Firebase Console → Project Settings → Service Accounts → Generate new private key

### 4. Run the project

```bash
npm run dev
```

Open [http://localhost:3000/feedback](http://localhost:3000/feedback)

---

## 🔥 Firebase Setup

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com)
2. Add a Web App (`</>`) and copy `firebaseConfig`
3. Enable **Firestore Database** in region `europe-west3`
4. Configure **Security Rules** (see below)
5. Generate a **Service Account** key

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /feedback/{docId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasAll(['name', 'message', 'createdAt'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.message is string
        && request.resource.data.message.size() > 0
        && request.resource.data.createdAt is int;
      allow update, delete: if false;
    }
  }
}
