export interface Book {
  title: string
  /** ISO date, e.g. 2024-05-30. Used to sort newest first. */
  releaseDate: string
  /** Path under /public, e.g. /images/books/my-book.jpg */
  image: string
  preface: string
  /** Amazon product URL */
  amazonUrl: string
}

// Add each book here. Order does not matter; getAllBooks() sorts by release date, newest first.
const books: Book[] = [
  {
    title: 'The AI-Native Manager: Leading Teams When Execution Costs Zero',
    releaseDate: '2026-10-05',
    image: '/images/books/The_AI_Native_Manager.jpg',
    amazonUrl: 'https://www.amazon.co.uk/dp/B0HLZBS5B4',
    preface: `Management was invented to solve a scarcity problem: human execution capacity was expensive, limited, and required coordination. AI has dissolved that constraint. Every management practice built on execution scarcity (allocation, prioritisation, performance measurement, delegation, hiring) must now be re-derived from first principles.

The AI-Native Manager is the operational playbook for that re-derivation. It provides managers, team leads, and delivery directors with a complete framework for redesigning how they lead teams when execution is abundant, direction is scarce, and the primary human contribution is judgment rather than throughput.

No hype. No tool tutorials. No generic leadership advice with AI sprinkled on top. Every chapter delivers a framework, a protocol, and a deployable management artefact.

The book moves through four parts: The New Operating System, Designing Work, Leading People, and Operating at Scale.

Book 3 of the AI Transformation Trilogy. The executive layer is covered. The individual layer is covered. This is the team layer where strategy meets execution, and where most organisational value is created or destroyed.`,
  },
  {
    title: 'Cognitive Refactoring: How to Re-Engineer Your Mind and Career When AI Changes Everything',
    releaseDate: '2026-09-08',
    image: '/images/books/Cognitive_Refactoring.jpg',
    amazonUrl: 'https://www.amazon.co.uk/dp/B0HJ57TG8M',
    preface: `AI has not just changed how work gets done. It has changed where human value lives.

The execution skills that built careers for decades are compressing toward commodity. The professionals who thrive next will not be those who learn AI tools. They will be those who re-engineer how they think, decide, and position themselves in an economy where judgment, direction, and accountability are the only appreciating assets.

Cognitive Refactoring is the operating manual for that re-engineering. It provides a structured framework for auditing your mental operating system, deprecating the cognitive habits that no longer serve you, and rebuilding your professional architecture from the ground up.

The book moves through three phases: Diagnosis, Practice, and Architecture. Written for knowledge workers, career defenders, and enterprise leaders who refuse to be either paralysed by fear or lulled by complacency.`,
  },
  {
    title: 'The AI-Native Executive: Leading the Shift from Tools to Autonomous Infrastructure',
    releaseDate: '2026-08-14',
    image: '/images/books/The_AI_Native_Executive.jpg',
    amazonUrl: 'https://www.amazon.co.uk/dp/B0HFB6K4MB',
    preface: `The enterprises that win the next decade will not be the ones with the best AI tools. They will be the ones that removed humans from the execution loop entirely.

Most organisations are spending millions on AI copilots that make their workforce marginally faster. A new breed of competitor is spending a fraction of that on autonomous infrastructure that makes their workforce structurally unnecessary for routine execution.

The AI-Native Executive is the strategic operating manual for leaders navigating this transition. Across twelve chapters, you will learn how to architect sovereign workflows, redesign your organisation around a three-layer model of human architects, supervisors, and digital executors, build proprietary data moats, manage inference budgets with the same rigour as headcount planning, and transition your workforce without destroying organisational trust.

No vendor hype. No technical jargon. Just the structural logic of the shift and the governance discipline required to lead it.`,
  },
  {
    title: 'The Price I Paid: A Father’s Wisdom for the Next Generation',
    releaseDate: '2026-07-25',
    image: '/images/books/The_Price_I_Paid.jpg',
    amazonUrl: 'https://www.amazon.co.uk/dp/B0HBQ6W79S',
    preface: `Life has only two teachers: Instruction and Experience. One costs you humility. The other costs you years.

The Price I Paid is a father's hard-won wisdom, written for his children but offered to anyone searching for honest, practical counsel on how to build a purposeful life.

Joseph Bolade Caxton-Idowu grew up in Nigeria, survived a destructive wilderness period, and eventually built a successful career in the UK across two decades plus of enterprise technology. Along the way, he paid steep prices, in time, money, relationships, and missed opportunities, for lessons that no one gave him in advance.

Covering twelve essential life principles, from discovering your purpose and protecting your vision, to managing your energy, mastering your craft, guarding your time, and navigating trust and betrayal, each chapter follows the same pattern: the lesson he was forced to learn, the personal stories behind it, and direct advice you can act on immediately.

"I want you to have my wisdom without having to pay my price."`,
  },
]

export function getAllBooks(): Book[] {
  return [...books].sort(
    (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  )
}
