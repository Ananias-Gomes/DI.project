import { useRef, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ContactForm({ profile = null }) {
  const { addContact } = useData();
  const [name, setName] = useState(profile?.name || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Informe seu nome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Informe um e-mail válido.';
    if (message.trim().length < 10) nextErrors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
    setErrors(nextErrors);
    setFeedback('');
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      ({ name: nameRef, email: emailRef, message: messageRef })[firstError]?.current?.focus();
      return;
    }
    addContact({ name: name.trim(), email: email.trim(), message: message.trim() });
    setFeedback('Mensagem registrada nesta demonstração. O envio não utiliza um servidor ou serviço de e-mail.');
    setMessage('');
    setErrors({});
  };

  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <div className="contact-intro"><span className="contact-icon"><Mail size={22} aria-hidden="true" /></span><span className="eyebrow">Estamos aqui para ajudar</span><h2 id="contact-title">Fale com o professor</h2><p>Envie sua dúvida ou comentário. Esta demonstração registra a mensagem apenas no navegador.</p><p className="contact-assurance">✓ Seus dados ficam neste dispositivo e podem ser apagados ao restaurar a demonstração.</p></div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="field-group"><label htmlFor="contact-name">Nome</label><input id="contact-name" ref={nameRef} type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} />{errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}</div>
        <div className="field-group"><label htmlFor="contact-email">E-mail</label><input id="contact-email" ref={emailRef} type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} />{errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}</div>
        <div className="field-group"><label htmlFor="contact-message">Mensagem</label><textarea id="contact-message" ref={messageRef} rows="4" value={message} onChange={(event) => setMessage(event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'} placeholder="Escreva sua dúvida aqui..." /><span className="field-hint" id="contact-message-hint">Mínimo de 10 caracteres.</span>{errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}</div>
        <button className="button button-primary" type="submit"><Send size={17} aria-hidden="true" /> Enviar mensagem</button>
        <p className="form-feedback" role="status" aria-live="polite">{feedback}</p>
      </form>
    </section>
  );
}
