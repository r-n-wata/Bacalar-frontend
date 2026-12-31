import { useTranslation } from 'react-i18next'
import { ContentPanel } from '../../components/atoms/ContentPanel'
import { PageIntro } from '../../components/molecules/PageIntro'
import { Seo } from '../seo/Seo'
import styles from './PrivacyNoticePage.module.scss'

const notice = {
  en: {
    title: 'Privacy Notice',
    description: 'How Sueno Bacalar handles information submitted through this website.',
    draft: 'Draft for review: the responsible party’s postal address is pending, along with confirmation of the retention period for unpublished submissions and whether production analytics is active.',
    sections: [
      { title: '1. Responsible party', body: 'The person responsible for personal data processed through this website is Ruth Nlandu Wata. For privacy requests, contact suenobacalar@gmail.com or WhatsApp +52 983 332 6070.' },
      { title: '2. Information we collect', body: 'When you submit an event, restaurant, or tour for review, we collect the listing details you provide, your name and preferred contact method, optional Instagram and WhatsApp details, and images or image links. The feedback form collects your feedback category and message, plus your name and email if you choose to provide them. If you sign in as a site administrator, we process your account identifier and email address. We also receive technical request information such as IP address, browser and device details, page activity, and error information. If you contact us by email, WhatsApp, or social media, we receive the information included in your message.' },
      { title: '3. Purposes', body: 'We use submission information to review, verify, contact you about, and manage proposed listings; to publish approved listing information; to operate, secure, and improve the website; and to respond to messages. Listing contact details and submitted media may appear publicly when a listing is approved. Please only provide contact information and media you are authorized to share.' },
      { title: '4. Service providers', body: 'We use Netlify to host the website, Render to run the backend, Supabase for application data and media storage, an SMTP email provider to deliver feedback and administrative email, and PostHog for analytics and error reporting when production configuration enables it. These providers process information to supply those services. Their systems may process data in other countries.' },
      { title: '5. Retention and choices', body: 'We keep information only for the time needed for the purposes above and applicable obligations. A specific retention schedule for rejected or unpublished submissions and uploaded images has not yet been set. Feedback messages are delivered to our email inbox and are not stored in the website database; they remain in the inbox while needed to respond and manage the feedback. You may ask us to limit use or disclosure, or request changes to a submission, by contacting us at the details above. Some listing information may remain public while the listing is published.' },
      { title: '6. Your privacy rights', body: 'You may request access to, correction or deletion of your personal information, or object to its use, by emailing suenobacalar@gmail.com with “Privacy request” in the subject. Include enough information for us to identify your request. We may ask for information to verify your identity before acting. We will respond through the contact method you provide.' },
      { title: '7. Analytics and external links', body: 'The website code supports PostHog page, interaction, and error analytics when production configuration enables it. Confirm whether this is active before final publication. Instagram, Facebook, WhatsApp, maps, and other external sites have their own privacy practices; their handling of information is governed by their respective notices.' },
      { title: '8. Changes', body: 'We may update this notice when our practices change. The current version will be posted on this page, with its effective date updated when a final notice is approved.' },
    ],
  },
  es: {
    title: 'Aviso de privacidad',
    description: 'Cómo Sueno Bacalar trata la información enviada a través de este sitio web.',
    draft: 'Borrador para revisión: falta el domicilio postal del responsable, además de confirmar el plazo de conservación de publicaciones no aprobadas y si la analítica está activa en producción.',
    sections: [
      { title: '1. Responsable', body: 'La persona responsable del tratamiento de datos personales a través de este sitio es Ruth Nlandu Wata. Para solicitudes de privacidad, escribe a suenobacalar@gmail.com o contacta por WhatsApp al +52 983 332 6070.' },
      { title: '2. Información que recopilamos', body: 'Cuando envías un evento, restaurante o tour para revisión, recopilamos los datos de la publicación que proporcionas, tu nombre y medio de contacto preferido, datos opcionales de Instagram y WhatsApp, e imágenes o enlaces a imágenes. El formulario de comentarios recopila la categoría y el mensaje, además de tu nombre y correo si decides proporcionarlos. Si inicias sesión como administrador del sitio, tratamos el identificador de tu cuenta y tu correo electrónico. También recibimos información técnica de la solicitud, como dirección IP, navegador y dispositivo, actividad en páginas e información de errores. Si nos contactas por correo, WhatsApp o redes sociales, recibimos la información que incluyas en tu mensaje.' },
      { title: '3. Finalidades', body: 'Usamos la información enviada para revisar, verificar, contactarte sobre y administrar publicaciones propuestas; publicar información aprobada; operar, proteger y mejorar el sitio; y responder mensajes. Los datos de contacto y medios de una publicación pueden mostrarse públicamente cuando se aprueba. Comparte únicamente información y medios que tengas autorización para proporcionar.' },
      { title: '4. Proveedores de servicios', body: 'Usamos Netlify para alojar el sitio, Render para operar el servidor, Supabase para los datos y el almacenamiento de medios, un proveedor de correo SMTP para enviar comentarios y avisos administrativos, y PostHog para analítica e informes de errores cuando la configuración de producción lo habilita. Estos proveedores tratan información para prestar esos servicios. Sus sistemas pueden procesar datos en otros países.' },
      { title: '5. Conservación y opciones', body: 'Conservamos la información únicamente durante el tiempo necesario para las finalidades anteriores y las obligaciones aplicables. Aún no se ha establecido un plazo específico para publicaciones rechazadas o no publicadas y sus imágenes. Los comentarios se envían a nuestro correo y no se guardan en la base de datos del sitio; permanecen en la bandeja mientras sean necesarios para responder y gestionar los comentarios. Puedes pedir que limitemos el uso o divulgación, o solicitar cambios a una publicación, escribiéndonos a los datos de contacto anteriores. Parte de la información puede seguir siendo pública mientras la publicación esté activa.' },
      { title: '6. Derechos de privacidad', body: 'Puedes solicitar acceso, rectificación o cancelación de tus datos personales, u oponerte a su tratamiento, escribiendo a suenobacalar@gmail.com con el asunto “Solicitud de privacidad”. Incluye información suficiente para identificar tu solicitud. Es posible que solicitemos datos para verificar tu identidad antes de atenderla. Responderemos por el medio de contacto que indiques.' },
      { title: '7. Analítica y enlaces externos', body: 'El código del sitio permite usar PostHog para analítica de páginas, interacciones y errores cuando la configuración de producción lo habilita. Confirma si está activo antes de publicar la versión final. Instagram, Facebook, WhatsApp, mapas y otros sitios externos tienen sus propias prácticas de privacidad; el tratamiento que realizan se rige por sus respectivos avisos.' },
      { title: '8. Cambios', body: 'Podemos actualizar este aviso cuando cambien nuestras prácticas. La versión vigente estará disponible en esta página y se actualizará su fecha de entrada en vigor cuando se apruebe el aviso definitivo.' },
    ],
  },
} as const

export function PrivacyNoticePage() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage === 'es' ? 'es' : 'en'
  const copy = notice[language]

  return (
    <section className={styles.page}>
      <Seo title={copy.title} description={copy.description} />
      <PageIntro eyebrow="Sueno Bacalar" title={copy.title} description={copy.description} />
      <ContentPanel>
        <p className={styles.draftNotice}>{copy.draft}</p>
        <div className={styles.sections}>
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </ContentPanel>
    </section>
  )
}
