export default function Faq({ items }) {
  return (
    <div className="faq">
      <h3>Frequently Asked Questions</h3>
      {items.map(({ question, answer }, index) => (
        <details key={question} name="faq">
          <summary>Q{index + 1}: {question}</summary>
          <div>{answer}</div>
        </details>
      ))}
    </div>
  )
}
