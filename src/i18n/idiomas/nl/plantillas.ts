import { numerar, type Datos, type Plantilla } from '../../../lib/plantillas'
import { formatoFecha } from '../../comun'

export const locale = 'nl-NL'
export const fecha = (iso: string) => formatoFecha(locale, iso)
const o = (valor: string, hueco: string) => valor.trim() || `[${hueco}]`

const firma = (d: Datos) =>
  [
    o(d.nombre, 'volledige naam'),
    d.documento.trim() && `Identiteitsbewijs: ${d.documento.trim()}`,
    o(d.correo, 'je e-mailadres'),
    d.telefono.trim() && `Telefoon: ${d.telefono.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const destinatario = (d: Datos) =>
  `Geachte functionaris voor gegevensbescherming van ${o(d.entidad, 'organisatie')},`

const contexto = (d: Datos) =>
  d.fechaAviso
    ? `naar aanleiding van de inbreuk in verband met persoonsgegevens die op ${fecha(d.fechaAviso)} is gemeld`
    : 'naar aanleiding van de inbreuk in verband met persoonsgegevens bij uw organisatie'

/**
 * Nederlandse brieven voor elk EU-land: ze noemen alleen de AVG, zonder nationale wetgeving.
 * Terminologie volgens de Nederlandse versie van Verordening (EU) 2016/679.
 * Nog te controleren door een moedertaalspreker met kennis van gegevensbescherming.
 */
const plantillas: Plantilla[] = [
  {
    tipo: 'brecha',
    grupo: 'inicial',
    titulo: 'Klacht over een datalek',
    descripcion: 'Welke gegevens van jou zijn getroffen en wat de organisatie heeft gedaan.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaAviso'],
    asunto: (d) => `Klacht over een inbreuk in verband met persoonsgegevens - ${o(d.nombre, 'naam')}`,
    cuerpo: (d) => `${destinatario(d)}

Ik wend mij tot u als mogelijk betrokkene ${contexto(d)}.

Op grond van de artikelen 15, 33 en 34 van Verordening (EU) 2016/679 (AVG) verzoek ik u mij binnen een maand schriftelijk te informeren over:

1. Wanneer de inbreuk plaatsvond, wat deze inhield en wanneer u er kennis van kreeg.
2. Of de inbreuk betrekking heeft op mijn persoonsgegevens en, zo ja, welke gegevens precies zijn getroffen.
3. Of daaronder inloggegevens vallen en, zo ja, hoe de wachtwoorden waren beveiligd.
4. De datum waarop u de inbreuk bij de toezichthoudende autoriteit heeft gemeld en het kenmerk van die melding, indien beschikbaar.
5. De waarschijnlijke gevolgen voor mij en wat u mij aanraadt om mezelf te beschermen.
6. De maatregelen die zijn genomen om de inbreuk in te dammen en het risico op identiteitsfraude, fraude of phishing te beperken.
7. Of de getroffen inloggegevens of identificatiegegevens zijn geblokkeerd of vernieuwd.
8. Een kopie van de persoonsgegevens die u over mij verwerkt, overeenkomstig artikel 15, lid 3, AVG.

Ik behoud mij het recht voor een klacht in te dienen bij de toezichthoudende autoriteit en aanspraak te maken op de schadevergoeding waarop ik op grond van artikel 82 AVG recht kan hebben.

U kunt mij identificeren aan de hand van dit e-mailadres, dat bij u bekend is in het kader van onze relatie. Als u aanvullende gegevens nodig heeft om mij te vinden, verzoek ik u mij te laten weten welke.

Hoogachtend,
${firma(d)}`,
  },
  {
    tipo: 'acceso',
    grupo: 'inicial',
    titulo: 'Recht op inzage',
    descripcion: 'Een kopie van je gegevens, waarvoor ze worden gebruikt en met wie ze worden gedeeld.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Verzoek om inzage (artikel 15 AVG) - ${o(d.nombre, 'naam')}`,
    cuerpo: (d) => `${destinatario(d)}

Op grond van artikel 15 van Verordening (EU) 2016/679 (AVG) verzoek ik u mij kosteloos en binnen een maand het volgende te verstrekken:

1. Uitsluitsel over de vraag of u mij betreffende persoonsgegevens verwerkt.
2. Een kopie van die gegevens.
3. De verwerkingsdoeleinden en de betrokken categorieën van persoonsgegevens.
4. De ontvangers aan wie de gegevens zijn of zullen worden verstrekt, met name ontvangers buiten de Europese Unie.
5. De periode gedurende welke de gegevens naar verwachting zullen worden opgeslagen of, als dat niet mogelijk is, de criteria om die periode te bepalen.
6. De bron van de gegevens, als u die niet bij mij heeft verzameld.
7. Of er sprake is van geautomatiseerde besluitvorming, met inbegrip van profilering, en de onderliggende logica.

U kunt mij identificeren aan de hand van dit e-mailadres. Als u aanvullende gegevens nodig heeft, verzoek ik u mij te laten weten welke.

Hoogachtend,
${firma(d)}`,
  },
  {
    tipo: 'supresion',
    grupo: 'inicial',
    titulo: 'Recht op gegevenswissing',
    descripcion: 'Laat je gegevens wissen als ze geen reden meer hebben om ze te bewaren.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono'],
    asunto: (d) => `Verzoek om gegevenswissing (artikel 17 AVG) - ${o(d.nombre, 'naam')}`,
    cuerpo: (d) => `${destinatario(d)}

Op grond van artikel 17 van Verordening (EU) 2016/679 (AVG) verzoek ik u de persoonsgegevens die u over mij verwerkt te wissen, met uitzondering van gegevens die u wettelijk verplicht bent te bewaren. Is dat het geval, dan verzoek ik u mij te laten weten welke gegevens u bewaart, op grond van welk wettelijk voorschrift en hoe lang.

Tevens verzoek ik u de wissing overeenkomstig artikel 19 AVG mee te delen aan iedere ontvanger aan wie u mijn gegevens heeft verstrekt, en mij binnen een maand schriftelijk te bevestigen dat de wissing heeft plaatsgevonden.

Hoogachtend,
${firma(d)}`,
  },
  {
    tipo: 'recordatorio',
    grupo: 'seguimiento',
    titulo: 'Herinnering',
    descripcion: 'Er is een maand verstreken sinds je verzoek en je hebt geen antwoord gekregen.',
    porCorreo: true,
    campos: ['nombre', 'correo', 'documento', 'telefono', 'fechaSolicitud'],
    asunto: (d) => `Verzoek niet binnen de termijn beantwoord - ${o(d.nombre, 'naam')}`,
    cuerpo: (d) => `${destinatario(d)}

Op ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum van je verzoek]'} heb ik u een verzoek over mijn persoonsgegevens gestuurd, waarop ik geen antwoord heb ontvangen.

Op grond van artikel 12, lid 3, van Verordening (EU) 2016/679 (AVG) moet u binnen een maand reageren. Die termijn kan alleen met nog twee maanden worden verlengd als u dat motiveert en mij daarover binnen de eerste maand informeert.

Ik verzoek u zo spoedig mogelijk te reageren. Doet u dat niet, dan dien ik een klacht in bij de toezichthoudende autoriteit.

Hoogachtend,
${firma(d)}`,
  },
  {
    tipo: 'autoridad',
    grupo: 'seguimiento',
    titulo: 'Klacht bij de toezichthouder',
    descripcion: 'Tekst voor de toezichthoudende autoriteit als ze nog steeds niet reageren of het antwoord niet volstaat.',
    porCorreo: false,
    campos: ['nombre', 'fechaAviso', 'fechaSolicitud'],
    asunto: () => 'Klacht: verzoek over persoonsgegevens niet beantwoord',
    cuerpo: (d) => `Ik dien een klacht in tegen ${o(d.entidad, 'organisatie')} op grond van artikel 77 van Verordening (EU) 2016/679 (AVG).

Feiten:

${numerar([
  d.brecha && `${d.fechaAviso ? `Op ${fecha(d.fechaAviso)} meldde de organisatie` : 'De organisatie had te maken met'} een inbreuk op de beveiliging die mijn persoonsgegevens kan raken.`,
  `Op ${d.fechaSolicitud ? fecha(d.fechaSolicitud) : '[datum van je verzoek]'} heb ik bij haar functionaris voor gegevensbescherming een verzoek ingediend om mijn rechten uit te oefenen op grond van de artikelen 15 tot en met 22 AVG.`,
  !d.plazoVigente && `De termijn van een maand van artikel 12, lid 3, AVG is verstreken zonder volledig antwoord.`,
])}

${d.brecha ? `Ik verzoek u de organisatie op te dragen mijn verzoek te beantwoorden en te onderzoeken of zij haar verplichtingen inzake beveiliging en melding (artikelen 32, 33 en 34 AVG) is nagekomen.` : `Ik verzoek u de organisatie op te dragen mijn verzoek te beantwoorden.`}

Bijgevoegd zijn een kopie van mijn verzoek en, indien van toepassing, van het ontvangen antwoord.

${o(d.nombre, 'volledige naam')}`,
  },
]

export default plantillas
