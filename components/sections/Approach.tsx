import { site } from '@/data/site';

const questions = [
  ['Which consultation should I choose?', 'Choose Vastu for a question about your home or workplace. Choose numerology for a question about a name or date of birth.'],
  ['Can we meet online?', 'Yes. Both types of consultation are available online in Hindi or English. For a Vastu site visit, ask about availability in your part of Delhi NCR.'],
  ['Do I need to send my birth date or floor plan?', 'You can enquire without either one. The Lo Shu tool calculates your grid on this device and leaves your birth date out of the booking message.'],
  ['How do I confirm a time and fee?', 'Choose your session and meeting preferences on the booking page. Agree on the fee and time directly with Anshikaa. Copying an enquiry does not reserve a slot.']
];

export default function Approach() {
  if (!site.approach) return null;
  return (
    <section id="approach" className="block" aria-labelledby="approach-title">
      <div className="block-head"><p className="label">Approach</p><h2 id="approach-title" className="display h2">How it <em>works.</em></h2></div>
      <ol className="steps">
        {site.approach.map((s, i) => (
          <li key={s.title} className="step"><span className="step-n display" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="display">{s.title}</h3><p>{s.text}</p></li>
        ))}
      </ol>
      <section className="questions" aria-labelledby="questions-title">
        <h2 className="display h2" id="questions-title">Before you <em>book.</em></h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
