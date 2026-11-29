/* Generato da build.py del secondo cervello (--sito). Non modificare a mano:
   il testo si cambia in testo-articolo.md, lo stile in stile.css. */
import clinicaStats from "@/lib/clinicaStats";

const CE = clinicaStats("en");
const CI = clinicaStats("it");
const CP = clinicaStats("pt");

export const CASO = {
  "it": {
    "titolo": "Assistente vocale per studi dentistici: caso studio | Automis",
    "descrizione": "" + CI.total + " chiamate, " + CI.closed + " chiuse senza la segretaria e " + CI.bookings + " appuntamenti: come un assistente vocale IA risponde al telefono di uno studio dentistico di Lisbona.",
    "h1": "7 mesi al telefono di una clinica dentale",
    "url": "https://automis.ai/it/use-cases/clinica-santa-maria",
    "og": "https://automis.ai/assets/og/caso-clinica-santa-maria-it.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/it/use-cases/clinica-santa-maria#article",
          "headline": "7 mesi al telefono di una clinica dentale",
          "description": "" + CI.total + " chiamate, " + CI.closed + " chiuse senza la segretaria e " + CI.bookings + " appuntamenti: come un assistente vocale IA risponde al telefono di uno studio dentistico di Lisbona.",
          "inLanguage": "it-IT",
          "dateModified": "2026-09-16",
          "image": [
            "https://automis.ai/assets/og/caso-clinica-santa-maria-it.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/it/use-cases/clinica-santa-maria"
          },
          "about": {
            "@type": "Dentist",
            "name": "Clínica Dentária Santa Maria dos Olivais",
            "alternateName": "Clínica Santa Maria dos Olivais",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lisboa",
              "addressCountry": "PT"
            }
          },
          "datePublished": "2026-09-16"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/it/use-cases/clinica-santa-maria#faq",
          "inLanguage": "it-IT",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Quante chiamate ha gestito l'assistente vocale?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Dal " + CI.range + " ha risposto a " + CI.total + " chiamate: " + CI.closed + " si sono chiuse senza passare dalla segretaria, " + CI.transferred + " sono passate a lei e " + CI.hungUp + " si sono chiuse nei primi 10 secondi. Gli appuntamenti presi sono " + CI.bookings + "."
              }
            },
            {
              "@type": "Question",
              "name": "In quali lingue risponde?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Può rispondere in portoghese europeo, inglese, italiano, spagnolo, francese e tedesco, e volendo anche in altre lingue. La chiamata parte in portoghese, e se chi chiama usa un'altra lingua l'assistente la cambia nella risposta successiva, senza passare la chiamata a nessuno."
              }
            },
            {
              "@type": "Question",
              "name": "Cosa fa se un paziente chiama per un'urgenza?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "La clinica non ha posti per le urgenze, e l'assistente non ne promette. Riconosce il problema, spiega che il primo posto potrebbe essere domani come fra una settimana e propone il primo posto libero oppure la segretaria, se la clinica è aperta."
              }
            },
            {
              "@type": "Question",
              "name": "Quando passa la chiamata a una persona?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Quando chi chiama insiste per parlare con una persona dopo che l'assistente ha provato a gestire la richiesta, per la pulizia degli impianti, quando qualcuno non vuole che la chiamata venga registrata e per le urgenze. È successo con " + CI.transferred + " chiamate su " + CI.total + "."
              }
            },
            {
              "@type": "Question",
              "name": "Da dove conviene partire con un assistente vocale?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Secondo noi da una linea sola, come abbiamo fatto qui con il numero degli annunci: se qualcosa va storto la spegni in un pomeriggio, e se funziona la allarghi."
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
              "name": "Clínica Santa Maria dos Olivais",
              "item": "https://automis.ai/it/use-cases/clinica-santa-maria"
            }
          ]
        }
      ]
    }
  },
  "en": {
    "titolo": "AI Voice Receptionist for a Dental Clinic: Case Study | Automis",
    "descrizione": "" + CE.total + " calls, " + CE.closed + " handled without the front desk and " + CE.bookings + " appointments booked: how an AI voice receptionist answers the phone at a dental clinic in Lisbon.",
    "h1": "7 months on a dental clinic's phone line",
    "url": "https://automis.ai/use-cases/clinica-santa-maria",
    "og": "https://automis.ai/assets/og/caso-clinica-santa-maria-en.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/use-cases/clinica-santa-maria#article",
          "headline": "7 months on a dental clinic's phone line",
          "description": "" + CE.total + " calls, " + CE.closed + " handled without the front desk and " + CE.bookings + " appointments booked: how an AI voice receptionist answers the phone at a dental clinic in Lisbon.",
          "inLanguage": "en",
          "dateModified": "2026-09-16",
          "image": [
            "https://automis.ai/assets/og/caso-clinica-santa-maria-en.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/use-cases/clinica-santa-maria"
          },
          "about": {
            "@type": "Dentist",
            "name": "Clínica Dentária Santa Maria dos Olivais",
            "alternateName": "Clínica Santa Maria dos Olivais",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lisboa",
              "addressCountry": "PT"
            }
          },
          "datePublished": "2026-09-16"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/use-cases/clinica-santa-maria#faq",
          "inLanguage": "en",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How many calls did the AI voice receptionist handle?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "From " + CE.range + " it answered " + CE.total + " calls: " + CE.closed + " were wrapped up without reaching the front desk, " + CE.transferred + " were passed to the receptionist and " + CE.hungUp + " were hung up within the first 10 seconds. It booked " + CE.bookings + " appointments."
              }
            },
            {
              "@type": "Question",
              "name": "Which languages does it speak?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It can answer in European Portuguese, English, Italian, Spanish, French and German, and in other languages too if needed. Every call starts in Portuguese, and if the caller uses another language the assistant switches in its next reply, without transferring the call."
              }
            },
            {
              "@type": "Question",
              "name": "What happens when a patient calls with an emergency?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The clinic has no emergency slots, and the assistant doesn't promise any. It acknowledges the problem, explains that the first slot could be tomorrow or a week away, and offers the first available slot or the front desk if the clinic is open."
              }
            },
            {
              "@type": "Question",
              "name": "When does it hand the call to a person?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "When the caller insists on a person after the assistant has tried to help, for implant cleanings, when someone doesn't want the call recorded, and for emergencies. That happened on " + CE.transferred + " calls out of " + CE.total + "."
              }
            },
            {
              "@type": "Question",
              "name": "Where should you start with an AI voice receptionist?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In our view, with a single line, the way we did here with the ads number: if something goes wrong you switch it off in an afternoon, and if it works you expand it."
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
              "name": "Clínica Santa Maria dos Olivais",
              "item": "https://automis.ai/use-cases/clinica-santa-maria"
            }
          ]
        }
      ]
    }
  },
  "pt": {
    "titolo": "Assistente de voz para clínicas dentárias | Automis",
    "descrizione": "" + CP.total + " chamadas, " + CP.closed + " resolvidas sem passar pela receção e " + CP.bookings + " marcações: como um assistente de voz atende o telefone de uma clínica dentária em Lisboa.",
    "h1": "7 meses ao telefone de uma clínica dentária",
    "url": "https://automis.ai/pt/use-cases/clinica-santa-maria",
    "og": "https://automis.ai/assets/og/caso-clinica-santa-maria-pt.png",
    "schema": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://automis.ai/pt/use-cases/clinica-santa-maria#article",
          "headline": "7 meses ao telefone de uma clínica dentária",
          "description": "" + CP.total + " chamadas, " + CP.closed + " resolvidas sem passar pela receção e " + CP.bookings + " marcações: como um assistente de voz atende o telefone de uma clínica dentária em Lisboa.",
          "inLanguage": "pt-PT",
          "dateModified": "2026-09-16",
          "image": [
            "https://automis.ai/assets/og/caso-clinica-santa-maria-pt.png"
          ],
          "author": {
            "@id": "https://automis.ai/#organization"
          },
          "publisher": {
            "@id": "https://automis.ai/#organization"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://automis.ai/pt/use-cases/clinica-santa-maria"
          },
          "about": {
            "@type": "Dentist",
            "name": "Clínica Dentária Santa Maria dos Olivais",
            "alternateName": "Clínica Santa Maria dos Olivais",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Lisboa",
              "addressCountry": "PT"
            }
          },
          "datePublished": "2026-09-16"
        },
        {
          "@type": "FAQPage",
          "@id": "https://automis.ai/pt/use-cases/clinica-santa-maria#faq",
          "inLanguage": "pt-PT",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Quantas chamadas tratou o assistente de voz?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "De " + CP.range + " atendeu " + CP.total + " chamadas: " + CP.closed + " ficaram resolvidas sem passar pela receção, " + CP.transferred + " passaram à rececionista e " + CP.hungUp + " foram desligadas nos primeiros 10 segundos. As marcações feitas são " + CP.bookings + "."
              }
            },
            {
              "@type": "Question",
              "name": "Em que línguas atende?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Pode atender em português europeu, inglês, italiano, espanhol, francês e alemão, e noutras línguas, se for preciso. A chamada começa em português e, se quem liga usar outra língua, o assistente muda na resposta seguinte, sem passar a chamada a ninguém."
              }
            },
            {
              "@type": "Question",
              "name": "O que faz se um paciente ligar com uma urgência?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A clínica não tem vagas para urgências, e o assistente não promete nenhuma. Reconhece o problema, explica que a primeira vaga tanto pode ser amanhã como daqui a uma semana e propõe o primeiro horário livre ou a receção, se a clínica estiver aberta."
              }
            },
            {
              "@type": "Question",
              "name": "Quando passa a chamada a uma pessoa?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Quando quem liga insiste em falar com uma pessoa depois de o assistente ter tentado resolver, para limpezas de implantes, quando alguém não quer a chamada gravada e nas urgências. Aconteceu em " + CP.transferred + " chamadas em " + CP.total + "."
              }
            },
            {
              "@type": "Question",
              "name": "Por onde vale a pena começar com um assistente de voz?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Para nós por uma linha só, como fizemos aqui com o número dos anúncios: se alguma coisa correr mal desliga-se numa tarde, e se resultar alarga-se."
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
              "name": "Clínica Santa Maria dos Olivais",
              "item": "https://automis.ai/pt/use-cases/clinica-santa-maria"
            }
          ]
        }
      ]
    }
  }
};
