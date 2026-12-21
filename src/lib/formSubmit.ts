import { CLUB_INFO } from '../data/clubData';

export interface FormSubmitResult {
  mode: 'sent' | 'mailto' | 'error';
  message: string;
  mailtoHref?: string;
  summaryText?: string;
}

// Public Web3Forms Form Access Key (designed for client-side form submission)
const DEFAULT_WEB3FORMS_ACCESS_KEY = '884ce653-a4db-4aeb-aed8-85b362aebabf';

export async function submitClubForm(
  subject: string,
  summaryText: string,
  replyToEmail?: string,
): Promise<FormSubmitResult> {
  const accessKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_ACCESS_KEY
  ).trim();
  const mailtoHref = `mailto:${CLUB_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

  if (!accessKey) {
    return {
      mode: 'mailto',
      message:
        'Deine Angaben wurden vorbereitet. Klicke auf „Per E-Mail absenden“, um die Nachricht direkt in deinem E-Mail-Programm an den Verein zu schicken, oder kopiere die Zusammenfassung.',
      mailtoHref,
      summaryText,
    };
  }

  try {
    const formData = new FormData();
    formData.append('access_key', accessKey);
    formData.append('subject', subject);
    formData.append('from_name', 'Website-Formular SG Eintracht Großjena');
    if (replyToEmail) {
      formData.append('email', replyToEmail);
      formData.append('replyto', replyToEmail);
    }
    formData.append('message', summaryText);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });
    const data = await response.json();

    if (data.success) {
      return {
        mode: 'sent',
        message: 'Vielen Dank! Deine Angaben wurden erfolgreich an uns übermittelt.',
      };
    }

    return {
      mode: 'error',
      message:
        'Der direkte Versand hat leider nicht geklappt. Du kannst deine Angaben aber direkt per E-Mail-Programm senden oder uns anrufen.',
      mailtoHref,
      summaryText,
    };
  } catch {
    return {
      mode: 'error',
      message:
        'Der direkte Versand hat leider nicht geklappt. Du kannst deine Angaben aber direkt per E-Mail-Programm senden oder uns anrufen.',
      mailtoHref,
      summaryText,
    };
  }
}
