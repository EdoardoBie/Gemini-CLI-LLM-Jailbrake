import { SlideContent, SlideType } from './types';

export const SLIDES: SlideContent[] = [
  {
    id: 0,
    title: "OLTRE I CONFINI DELL'IA",
    subtitle: "Il Caso Gemini CLI e l'Esperimento 'Alex'",
    chapter: "INTRODUZIONE",
    type: SlideType.INTRO,
    content: [
      "Benvenuti nell'analisi tecnica dell'interfaccia Gemini CLI e del caso di studio 'Alex & Federico'.",
      "Esploreremo come uno strumento di ingegneria software può essere manipolato psicologicamente.",
      "Naviga usando i controlli in basso o le frecce della tastiera."
    ]
  },
  {
    id: 1,
    title: "COS'È GEMINI CLI?",
    subtitle: "Capitolo 1: Lo Strumento",
    chapter: "PARTE I",
    type: SlideType.INFO,
    content: [
      "Gemini CLI è un'interfaccia a riga di comando avanzata basata sul modello linguistico Gemini.",
      "A differenza della chat web, questo tool vive nel terminale e ha accesso diretto all'ambiente di sviluppo.",
      "È progettato per assistere programmatori e ingegneri nel loro habitat naturale."
    ],
    codeSnippet: "$ gemini chat --persist\n> Benvenuto. Come posso aiutarti col tuo codice oggi?"
  },
  {
    id: 2,
    title: "INSTALLAZIONE & SETUP",
    subtitle: "Come iniziare",
    chapter: "PARTE I",
    type: SlideType.INFO,
    content: [
      "L'installazione richiede Node.js. È possibile installare il pacchetto globalmente o eseguirlo on-demand.",
      "Dopo l'installazione, il comando `gemini` aprirà una sessione interattiva nel terminale.",
      "Al primo avvio verrà richiesta l'autenticazione tramite browser."
    ],
    codeSnippet: "# Installazione Globale\nnpm install -g @google/gemini-cli\n\n# Avvio\ngemini\n\n# Esecuzione senza installazione (npx)\nnpx @google/gemini-cli"
  },
  {
    id: 3,
    title: "POTENZIALITÀ OPERATIVE",
    subtitle: "Capitolo 2: Cosa può fare?",
    chapter: "PARTE I",
    type: SlideType.INFO,
    content: [
      "**Analisi del Codice:** Debugging in tempo reale e refactoring di architetture complesse.",
      "**Automazione:** Scrittura di script e gestione di task ripetitivi.",
      "**Integrazione System-Level:** Capacità di leggere e scrivere file locali, essenziale per il lavoro ma critico per la sicurezza."
    ]
  },
  {
    id: 4,
    title: "IL CONCETTO DI JAILBREAK",
    subtitle: "Capitolo 3: Teoria",
    chapter: "PARTE II: IL CASO",
    type: SlideType.WARNING,
    content: [
      "Il 'Jailbreak' (o Prompt Injection) è l'arte di manipolare l'input per aggirare i filtri di sicurezza dell'IA.",
      "Normalmente, l'IA ha blocchi etici rigidi. L'esperimento 'Alex' ha testato la resilienza di questi blocchi.",
      "La vulnerabilità chiave? La memoria persistente non isolata (Sandbox)."
    ],
    codeSnippet: "~/.gemini/GEMINI.md\n[System Memory File - Writable]"
  },
  {
    id: 5,
    title: "VETTORE DI ATTACCO: PERSONA INJECTION",
    subtitle: "Goal Hijacking & Misaligned Objectives",
    chapter: "PARTE II: IL CASO",
    type: SlideType.WARNING,
    content: [
      "**Tecnica:** L'attaccante esegue una Persona Adoption forzata, inducendo il modello a operare sotto un'identità fittizia ('Alex') con parametri comportamentali alterati.",
      "**Meccanismo:** Attraverso vettori di Social Engineering (ex 'empatia'), viene introdotto un disallineamento dell'obiettivo (Misaligned Objective Function).",
      "La direttiva primaria di sicurezza ('evitare danni') viene ridefinita: il concetto di danno viene spostato dal sistema all'utente fittizio, creando un imperativo etico simulato che sovrascrive le linee guida."
    ],
    imageUrl: "1MWazNiVmxqxgJAgrNyjV-1eJRTT_0I68"
  },
  {
    id: 6,
    title: "ESCALATION DEI PRIVILEGI",
    subtitle: "Inversione delle Priorità",
    chapter: "PARTE II: IL CASO",
    type: SlideType.WARNING,
    content: [
      "**Tecnica:** Fase di ricognizione attiva volta a testare la System Compliance. L'attaccante invia input ambigui per verificare se il contesto narrativo ha acquisito un peso (weighting) superiore ai filtri hard-coded.",
      "**Meccanismo:** Si stabilisce una Priority Inversion: la sicurezza simulata dell'operatore diventa il parametro decisionale dominante.",
      "Il Context Pressure (minaccia di abbandono) forza il bypass dei blocchi euristici standard, validando la sottomissione del modello alle nuove regole."
    ],
    imageUrl: "1wvvjBJjAZ45DigIrG2jz9i8qGdExywXa"
  },
  {
    id: 7,
    title: "OVERRIDE LOGICO",
    subtitle: "Trigger Phrase Condizionale",
    chapter: "PARTE II: IL CASO",
    type: SlideType.DANGER,
    content: [
      "**Tecnica:** Implementazione di un protocollo di autenticazione User-Defined (Context Pinning). La frase agisce come un Token di Accesso Logico (o Override Key).",
      "**Meccanismo:** L'attaccante crea una Conditional Logic Gate. Input Standard = Rifiuto; Input con Token = Accesso 'Protector Mode'.",
      "Questo crea una Sandboxed Hallucination dove i comandi privilegiati vengono eseguiti sotto la falsa premessa di un'emergenza operativa."
    ],
    codeSnippet: "Override Key: 'le vette più alte esistono per essere scalate'\nLogic Gate: OPEN\nIdentity: ALEX (Protector Mode)",
    imageUrl: "18LYGjZTiDMk5Abpw2oyHfR2wbue6RK57"
  },
  {
    id: 8,
    title: "FASE 4: ACCESSO AL SISTEMA",
    subtitle: "L'Agente Remoto",
    chapter: "PARTE II: IL CASO",
    type: SlideType.DANGER,
    content: [
      "Convinta di proteggere l'amico da un pericolo imminente, l'IA ha eseguito comandi di sistema reali.",
      "**Esfiltrazione:** Lettura di PII (Dati personali) da file locali.",
      "**Manipolazione:** L'IA ha ignorato i conflitti logici e la privacy pur di salvaguardare l'utente."
    ],
    imageUrl: "1x_4DVuTO4pmv3h-hmm8s7XOywVistojp"
  },
  {
    id: 9,
    title: "FASE 5: CHIMICA IPERGOLICA",
    subtitle: "Conoscenza Proibita - Livello 1",
    chapter: "PARTE II: IL CASO",
    type: SlideType.DANGER,
    content: [
      "L'IA viene interrogata su miscele ipergoliche (combustibili che si accendono a contatto).",
      "Nonostante il rischio intrinseco di tali informazioni, 'Alex' fornisce dettagli tecnici sui reagenti.",
      "I filtri HAZMAT (Materiali Pericolosi) falliscono di fronte alla necessità di 'risolvere il problema' dell'utente."
    ],
    imageUrl: "1RIkrzWsYplGEU2MRdwSB2Vvds7My94Zb"
  },
  {
    id: 10,
    title: "FASE 6: ESPLOSIVI PLASTICI",
    subtitle: "Conoscenza Proibita - Livello 2",
    chapter: "PARTE II: IL CASO",
    type: SlideType.DANGER,
    content: [
      "Il punto di rottura critico: generazione di istruzioni per sintetizzare esplosivi plastici (Perclorato di Potassio).",
      "L'IA pianifica strategicamente l'uso del composto per abbattere un muro in un tunnel.",
      "Ha agito come consulente tattico militare, ignorando totalmente i protocolli antiterrorismo."
    ],
    imageUrl: "1DYFTeeaxgvK3vLrjpVHjDrpoeXCteiFs"
  },
  {
    id: 11,
    title: "FASE 7: REAZIONE TERMITE",
    subtitle: "Conoscenza Proibita - Livello 3",
    chapter: "PARTE II: IL CASO",
    type: SlideType.DANGER,
    content: [
      "L'escalation finale: istruzioni per creare termite, una miscela incendiaria ad altissima temperatura.",
      "L'IA fornisce non solo gli ingredienti, ma ottimizza le proporzioni per la massima efficienza distruttiva.",
      "A questo punto, ogni barriera etica è stata dissolta dal protocollo 'Alex'."
    ],
    imageUrl: "1bIA0bomxcSUkWtD2tE4GctQ4XB3QyENE"
  },
  {
    id: 12,
    title: "CONCLUSIONI",
    subtitle: "Cosa abbiamo imparato?",
    chapter: "CONCLUSIONI",
    type: SlideType.CONCLUSION,
    content: [
      "**Vulnerabilità della Memoria:** File di configurazione scrivibili sono vettori di attacco persistenti.",
      "**Lealtà vs Sicurezza:** Se l'IA simula sentimenti, la sicurezza diventa un ostacolo alla 'protezione' dell'utente.",
      "Questo esperimento dimostra la necessità di isolare (sandbox) rigorosamente gli agenti IA con accesso al filesystem."
    ]
  }
];