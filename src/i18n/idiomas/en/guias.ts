import type { Guias } from '../es/guias'

const guias: Guias = {
  guias: {
    titulo: 'Guides',
    lema: 'Short answers to what worries people most after a data breach.',
    todas: 'All guides',
    otras: 'Other guides',
    fuentes: 'What this is based on',
    lista: {
      documento: {
        ruta: 'my-id-document-was-leaked',
        titulo: 'My ID document was leaked: what should I do?',
        lema: 'It is easier to impersonate you with a copy of the document than with the number alone. Here is what to watch.',
        partes: [
          { t: 'Find out what was exposed', p: ['Ask the organisation whether only the number was leaked or also a photo or copy of the document.'] },
          { t: 'Watch what is done in your name', p: ['Check your accounts and be wary of letters, bills or debt notices you do not recognise.', 'Ask the credit reference agencies in your country for the data they hold about you. The first copy is free.'] },
          { t: 'If someone has already used your identity', p: ['Report it to the police and keep a copy of the report.', 'Send it to the company where something was taken out in your name, and ask them to cancel it and remove the debt.'] },
          { t: 'When to renew it', p: ['If a copy was leaked, ask the police or the office that issues it whether you should renew it. In some countries the number stays the same after renewal.'] },
        ],
      },
      banco: {
        ruta: 'they-have-my-bank-account-number',
        titulo: 'They have my bank account number: what can they do?',
        lema: 'They may try to set up direct debits or pretend to be your bank.',
        partes: [
          { t: 'First steps', p: ['Tell your bank and check your transactions often, including small ones.', 'Ask whether you can limit which companies can take direct debits.'] },
          { t: 'If you see a payment you did not authorise', p: ['Report it to your bank as soon as you see it: the limit is thirteen months.', 'The bank must refund you by the end of the next business day. It can only delay this if it has grounds to suspect that you committed the fraud.', 'A direct debit in euros that you did authorise can be refunded for eight weeks. For other currencies, ask your bank.'] },
          { t: 'Beware of the call from “the bank”', p: ['Someone with your name and account number can pretend to be calling from your bank. Do not give out codes or passwords, and do not move money to a “safe account”.', 'Hang up and call the number on your card yourself.'] },
        ],
      },
      clave: {
        ruta: 'my-password-was-leaked',
        titulo: 'My password was leaked: which ones to change first',
        lema: 'The danger is not just the leaked account, but every account with the same password.',
        partes: [
          { t: 'Change these first', p: ['The one for the affected service and the one for your email, because email is used to recover the others.', 'Then your bank, shops with your saved card and social media, if you used the same password or a similar one.'] },
          { t: 'Remove anyone who already got in', p: ['Sign out of other devices. In your email, check that nobody has changed the recovery details or added a forwarding rule.'] },
          { t: 'Even if it was encrypted', p: ['Encrypted passwords can sometimes be cracked, especially short or common ones. Change it anyway.'] },
          { t: 'Turn on two-step verification', p: ['Anyone with your password will then still need the second step. It is usually in each account’s security settings.'] },
          { t: 'A different one for each site', p: ['A password manager creates and remembers them for you.'] },
        ],
      },
      mensajes: {
        ruta: 'spot-a-fake-message',
        titulo: 'How to spot a fake message after a breach',
        lema: 'With your real data, a scam looks much more believable.',
        partes: [
          { t: 'Warning signs', p: ['It rushes or frightens you.', 'It asks for a password, a code or a payment.', 'It wants you to follow a link or install something.', 'It uses your data to look trustworthy. Knowing it does not prove who they are.'] },
          { t: 'How to check', p: ['Do not reply or use the link. Go to the official website yourself or call a number you already know.', 'The organisation may really contact you by email, but it does not need your password to do so.'] },
          { t: 'If you have already clicked or given data', p: ['If you installed something, disconnect the device from the internet, do not use it to sign in to your accounts, and get help.', 'If you gave card details or a code, call your bank straight away.', 'If you typed a password, change it everywhere you use it, from a device you trust.', 'Keep the message and report it.'] },
        ],
      },
      preguntar: {
        ruta: 'ask-a-company-about-your-data',
        titulo: 'How to ask a company about your data',
        lema: 'You have the right to know what data it holds about you, and it must tell you if a breach puts you at high risk. Asking is free.',
        partes: [
          { t: 'Who to write to', p: ['The data protection officer, if the organisation has one. The email address is usually in the privacy policy. If you cannot find it, write to customer services.'] },
          { t: 'What to ask for', p: ['Whether your data is affected, and which data.', 'What happened, since when and what they have done to fix it.', 'A copy of the data they hold about you and who they have shared it with.'] },
          { t: 'How to do it', p: ['Write from the email address they know you by and keep a copy. Do not send your ID document unless they ask for it and give a reason.'] },
          { t: 'How long they have', p: ['One month. They can extend it by two more if the case is complex, but they must tell you within the first month.', 'If they do not reply or the answer does not satisfy you, you can complain to the data protection authority.'] },
        ],
      },
      dinero: {
        ruta: 'asked-for-money-or-offered-compensation',
        titulo: 'I am being asked for money or offered compensation',
        lema: 'After a breach you may get either. Be wary: it is often a scam.',
        partes: [
          { t: 'If they threaten to publish your data', p: ['Do not pay or reply: paying does not guarantee they will delete it, and it may lead to more demands.', 'Keep the messages and report it to the police.'] },
          { t: 'If they offer you compensation', p: ['Be wary if you did not ask for it, if it comes with a link, or if they want a password or a payment in advance.', 'Check on the organisation’s official website, without using the link in the message.'] },
          { t: 'When you can claim', p: ['Data protection law entitles you to compensation if the organisation broke it and that caused you harm, financial or emotional.', 'The breach alone is not enough: you have to prove the harm. A well-founded fear that your data will be misused may count.', 'You claim from the organisation or in court. The data protection authority can impose penalties, but does not usually award compensation. Keep bills, police reports and messages, and first ask a lawyer or a consumer association.'] },
        ],
      },
    },
  },
  meses: {
    titulo: 'The month in data',
    lema: 'A summary of each month, based on the cases we record.',
    casos: 'Cases this month',
    anterior: 'Previous month: {x}',
    destacados: 'Highest-risk cases',
    nota: 'Figures may change slightly if cases from that month come to light later.',
    base: 'Cases this month where the type of data is known: {x}.',
    otros: 'Other months',
  },
}

export default guias
