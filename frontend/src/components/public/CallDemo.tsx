import { Phone, PhoneOff, RotateCcw } from 'lucide-react'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { DemoNotice } from '../common/DemoNotice'
import { useCallDemo, type DemoCallStatus } from '../../hooks/useCallDemo'
import { formatDuration } from '../../utils/format'

const statusLabels: Record<DemoCallStatus, string> = {
  idle: 'Not started',
  connecting: 'Connecting…',
  active: 'Call in progress',
  ended: 'Call ended',
}

const statusTones = {
  idle: 'gray',
  connecting: 'amber',
  active: 'green',
  ended: 'gray',
} as const

const script = [
  "DUHUZE iragufasha kubona amakuru y'ubuhinzi. Reka ndebe amakuru ajyanye n'igihe cyo gutera ibigori.",
  'Muri rusange, ibigori biterwa nyuma y’imvura ya mbere yizewe. Menya ukwezi kw’imvura muri akarere kawe, ukoreshe imbuto yemewe kandi ugatera mu mwobo wa sentimetero 3 kugeza 5.',
  'Niba ukeneye inama zijyanye n’akarere kawe, DUHUZE ishobora kugufasha kubona itsinda ry’abahinzi cyangwa serivisi y’ubuhinzi. Iyi nteruro ni igice cy’icyitegererezo gusa.',
]

export function CallDemo() {
  const { status, revealed, elapsed, start, end, reset } = useCallDemo()
  const active = status === 'active' || status === 'connecting'

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="border-b border-line-200 bg-brand-950 p-6 text-white lg:border-b-0 lg:border-r sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-200">Call experience preview</p>
          <h3 className="mt-3 text-xl font-semibold">How a farmer hears the answer</h3>
          <p className="mt-3 text-sm leading-6 text-brand-100">
            A short scripted example of a Kinyarwanda call. No microphone, phone network, or AI service is connected in this demo.
          </p>

          <div className="mt-7 border border-white/15 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-brand-100">Call status</span>
              <Badge tone={statusTones[status]}>{statusLabels[status]}</Badge>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4 text-sm">
              <span className="text-brand-100">Duration</span>
              <span className="font-medium tabular-nums">{formatDuration(elapsed)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={start}
              disabled={active}
              className="bg-white text-brand-950 hover:bg-brand-50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {status === 'idle' ? 'Start demo call' : 'Restart demo call'}
            </Button>
            {active ? (
              <Button variant="danger" onClick={end}>
                <PhoneOff className="h-4 w-4" aria-hidden="true" />
                End call
              </Button>
            ) : null}
            {status === 'ended' ? (
              <Button variant="outline" onClick={reset} className="border-white/30 bg-transparent text-white hover:bg-white/10">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </Button>
            ) : null}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <DemoNotice>
            This is a visual demonstration, not a real phone call. The answer is fixed sample text and is not generated from a knowledge base.
          </DemoNotice>

          <div className="mt-6 space-y-5" aria-live="polite">
            <div className="border-l-2 border-brand-800 pl-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Farmer</p>
              <p className="mt-1 text-sm leading-6 text-ink-800">
                “Ndashaka kumenya igihe cyiza cyo gutera ibigori.”
              </p>
              <p className="mt-1 text-xs text-ink-400">“I want to know the best time to plant maize.”</p>
            </div>

            {status === 'idle' ? (
              <p className="border border-dashed border-line-200 bg-sand-50 px-4 py-5 text-sm text-ink-600">
                Start the demo call to see how DUHUZE listens, retrieves information and answers by voice.
              </p>
            ) : null}

            {revealed >= 1 ? (
              <div className="border-l-2 border-line-200 pl-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">DUHUZE · Listening</p>
                <p className="mt-1 text-sm leading-6 text-ink-800">{script[0]}</p>
              </div>
            ) : null}

            {revealed >= 2 ? (
              <div className="border-l-2 border-line-200 pl-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">DUHUZE · Answer</p>
                <p className="mt-1 text-sm leading-6 text-ink-800">{script[1]}</p>
              </div>
            ) : null}

            {revealed >= 3 ? (
              <div className="border-l-2 border-line-200 pl-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">DUHUZE · Next step</p>
                <p className="mt-1 text-sm leading-6 text-ink-800">{script[2]}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  )
}
