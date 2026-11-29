/* Generato da build.py del secondo cervello (--sito). Non modificare a mano:
   il testo si cambia in testo-articolo.md, lo stile in stile.css. */
import adifesaStats from "@/lib/adifesaStats";

const AE = adifesaStats("en");
const AI = adifesaStats("it");
const AP = adifesaStats("pt");

export const CASO = {
  "it": {
    "titolo": "Automazione Meta per commenti e DM: caso studio | Automis",
    "descrizione": AI.total + " conversazioni e " + AI.complete + " schede complete, di cui 3 su 10 diventano clienti: come un'automazione gestisce commenti e messaggi su Facebook e Instagram.",
    "h1": AI.monthsCap + " mesi nei commenti di Facebook e Instagram",
    "url": "https://automis.ai/it/use-cases/adifesa",
    "og": "https://automis.ai/assets/og/caso-adifesa-it.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/it/use-cases/adifesa#article",
          "headline": AI.monthsCap + " mesi nei commenti di Facebook e Instagram",
          "description": AI.total + " conversazioni e " + AI.complete + " schede complete, di cui 3 su 10 diventano clienti: come un'automazione gestisce commenti e messaggi su Facebook e Instagram.",
          "inLanguage": "it-IT",
          "dateModified": "2026-11-10",
          "image": [
            "https://automis.ai/assets/og/caso-adifesa-it.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/it/use-cases/adifesa"
          },
          "about": {
            "@type": "Organization",
            "name": "Associazione ADifesa",
            "alternateName": "ADifesa",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lissone",
              "addressRegion": "MB",
              "addressCountry": "IT"
            }
          },
          "datePublished": "2026-09-21"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/it/use-cases/adifesa#faq",
          "inLanguage": "it-IT",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Quante conversazioni ha gestito l'automazione?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Dal " + AI.range + " ha gestito " + AI.total + " conversazioni fra commenti e messaggi privati su Facebook e Instagram, con " + AI.people + " persone diverse. Ne sono usciti " + AI.qualified + " contatti qualificati e " + AI.complete + " schede complete di nome, telefono ed email."
              }
            },
            {
              "@type": "Question",
              "name": "Risponde anche ai commenti pubblici o solo ai messaggi privati?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A entrambi. Sotto il commento pubblico risponde dopo un'attesa voluta di tre minuti, e in parallelo apre la conversazione privata. Nella finestra osservata ha scritto " + AI.publicReplies + " risposte pubbliche e " + AI.privateReplies + " messaggi privati."
              }
            },
            {
              "@type": "Question",
              "name": "Cosa succede se qualcuno scrive il suo numero di telefono in un commento?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Il commento viene nascosto e la conversazione si sposta in privato. Un numero di telefono in chiaro sotto un'inserzione è un rischio per chi lo ha scritto, non un contatto da raccogliere."
              }
            },
            {
              "@type": "Question",
              "name": "Quando interviene una persona?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Quando serve, e sempre per scelta del cliente: dal pannello di controllo l'automazione si spegne sulla singola conversazione e il team continua a mano. È successo con " + AI.handed + " conversazioni su " + AI.total + ", meno di una su venti."
              }
            },
            {
              "@type": "Question",
              "name": "Quanti di quei contatti diventano clienti?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Secondo l'associazione, 3 schede complete su 10 diventano clienti con almeno una pratica aperta. È un dato loro, dal loro sistema: il nostro database si ferma alla scheda completa, cioè nome, telefono, email e prodotto."
              }
            },
            {
              "@type": "Question",
              "name": "Quanto ci vuole a metterla in piedi?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Dipende da quanto sono definite le regole. La parte lunga non è il software, è scrivere nero su bianco quando un caso rientra e quando no: qui sono dieci regole con finestre di anni, importi minimi e nomi di finanziarie. Per i messaggi diretti di Instagram va messa in conto anche l'approvazione dei permessi da parte di Meta."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://automis.ai/it"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Casi studio",
              "item": "https://automis.ai/it/use-cases"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "ADifesa",
              "item": "https://automis.ai/it/use-cases/adifesa"
            }
          ]
        }
      ]
    }
  },
  "en": {
    "titolo": "Meta Comment and DM Automation: Case Study | Automis",
    "descrizione": AE.total + " conversations and " + AE.complete + " complete records, 3 in 10 of which become clients: how an automation handles Facebook and Instagram comments and DMs.",
    "h1": AE.monthsCap + " months in the comments on Facebook and Instagram",
    "url": "https://automis.ai/use-cases/adifesa",
    "og": "https://automis.ai/assets/og/caso-adifesa-en.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/use-cases/adifesa#article",
          "headline": AE.monthsCap + " months in the comments on Facebook and Instagram",
          "description": AE.total + " conversations and " + AE.complete + " complete records, 3 in 10 of which become clients: how an automation handles Facebook and Instagram comments and DMs.",
          "inLanguage": "en",
          "dateModified": "2026-11-10",
          "image": [
            "https://automis.ai/assets/og/caso-adifesa-en.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/use-cases/adifesa"
          },
          "about": {
            "@type": "Organization",
            "name": "Associazione ADifesa",
            "alternateName": "ADifesa",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lissone",
              "addressRegion": "MB",
              "addressCountry": "IT"
            }
          },
          "datePublished": "2026-09-21"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/use-cases/adifesa#faq",
          "inLanguage": "en",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How many conversations did the automation handle?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "From " + AE.range + " it handled " + AE.total + " conversations across comments and private messages on Facebook and Instagram, with " + AE.people + " different people. They produced " + AE.qualified + " qualified contacts and " + AE.complete + " records complete with name, phone and email."
              }
            },
            {
              "@type": "Question",
              "name": "Does it answer public comments too, or only private messages?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Both. Under a public comment it replies after a deliberate three-minute wait, and opens the private conversation in parallel. In the window observed it wrote " + AE.publicReplies + " public replies and " + AE.privateReplies + " private messages."
              }
            },
            {
              "@type": "Question",
              "name": "What happens if someone posts their phone number in a comment?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The comment is hidden and the conversation moves into private messages. A phone number sitting in the open under an ad is a risk to the person who wrote it, not a lead to collect."
              }
            },
            {
              "@type": "Question",
              "name": "When does a person step in?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Whenever the client decides: from the control panel the automation is switched off on that single conversation and the team carries on by hand. It happened on " + AE.handed + " conversations out of " + AE.total + ", fewer than one in twenty."
              }
            },
            {
              "@type": "Question",
              "name": "How many of those contacts become clients?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "According to the association, 3 out of every 10 complete records become clients with at least one case opened. That is their figure, from their system: our database stops at the complete record, meaning name, phone, email and product."
              }
            },
            {
              "@type": "Question",
              "name": "How long does it take to set up?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on how well defined the rules are. The long part isn't the software, it's writing down exactly when a case qualifies and when it doesn't: here that meant ten rules with windows of years, minimum amounts and named lenders. For Instagram direct messages, factor in Meta's approval of the permissions as well."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://automis.ai"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Case studies",
              "item": "https://automis.ai/use-cases"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "ADifesa",
              "item": "https://automis.ai/use-cases/adifesa"
            }
          ]
        }
      ]
    }
  },
  "pt": {
    "titolo": "Automação de comentários e DM na Meta: caso | Automis",
    "descrizione": AP.total + " conversas e " + AP.complete + " fichas completas, das quais 3 em cada 10 se tornam clientes: como uma automação trata comentários e DMs no Facebook e no Instagram.",
    "h1": AP.monthsCap + " meses nos comentários do Facebook e do Instagram",
    "url": "https://automis.ai/pt/use-cases/adifesa",
    "og": "https://automis.ai/assets/og/caso-adifesa-pt.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/pt/use-cases/adifesa#article",
          "headline": AP.monthsCap + " meses nos comentários do Facebook e do Instagram",
          "description": AP.total + " conversas e " + AP.complete + " fichas completas, das quais 3 em cada 10 se tornam clientes: como uma automação trata comentários e DMs no Facebook e no Instagram.",
          "inLanguage": "pt-PT",
          "dateModified": "2026-11-10",
          "image": [
            "https://automis.ai/assets/og/caso-adifesa-pt.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/pt/use-cases/adifesa"
          },
          "about": {
            "@type": "Organization",
            "name": "Associazione ADifesa",
            "alternateName": "ADifesa",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lissone",
              "addressRegion": "MB",
              "addressCountry": "IT"
            }
          },
          "datePublished": "2026-09-21"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/pt/use-cases/adifesa#faq",
          "inLanguage": "pt-PT",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Quantas conversas tratou a automação?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "De " + AP.range + " tratou " + AP.total + " conversas entre comentários e mensagens privadas no Facebook e no Instagram, com " + AP.people + " pessoas diferentes. Delas saíram " + AP.qualified + " contactos qualificados e " + AP.complete + " fichas completas com nome, telefone e email."
              }
            },
            {
              "@type": "Question",
              "name": "Responde também aos comentários públicos ou só às mensagens privadas?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A ambos. Sob o comentário público responde depois de uma espera propositada de três minutos, e em paralelo abre a conversa privada. Na janela observada escreveu " + AP.publicReplies + " respostas públicas e " + AP.privateReplies + " mensagens privadas."
              }
            },
            {
              "@type": "Question",
              "name": "O que acontece se alguém escrever o número de telefone num comentário?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "O comentário é escondido e a conversa passa para as mensagens privadas. Um número de telefone à vista de todos sob um anúncio é um risco para quem o escreveu, não um contacto a recolher."
              }
            },
            {
              "@type": "Question",
              "name": "Quando entra uma pessoa?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Quando o cliente decide: a partir do painel de controlo a automação é desligada naquela conversa e a equipa continua à mão. Aconteceu em " + AP.handed + " conversas em " + AP.total + ", menos de uma em vinte."
              }
            },
            {
              "@type": "Question",
              "name": "Quantos desses contactos se tornam clientes?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Segundo a associação, 3 em cada 10 fichas completas tornam-se clientes com pelo menos um processo aberto. É um dado deles, do sistema deles: a nossa base de dados para na ficha completa, ou seja nome, telefone, email e produto."
              }
            },
            {
              "@type": "Question",
              "name": "Quanto tempo demora a montar?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Depende de quão definidas estão as regras. A parte demorada não é o software, é pôr por escrito quando um caso se enquadra e quando não: aqui foram dez regras com janelas de anos, valores mínimos e nomes de financeiras. Para as mensagens diretas do Instagram, há que contar também com a aprovação das permissões pela Meta."
              }
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://automis.ai/pt"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Casos de estudo",
              "item": "https://automis.ai/pt/use-cases"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "ADifesa",
              "item": "https://automis.ai/pt/use-cases/adifesa"
            }
          ]
        }
      ]
    }
  }
};
