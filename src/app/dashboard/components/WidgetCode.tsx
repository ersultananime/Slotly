'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, CheckCircle2, Copy, ExternalLink } from 'lucide-react'

type Platform = 'tilda' | 'wordpress' | 'html' | 'nextjs'

type Guide = {
  label: string
  code: string
  steps: string[]
  note?: string
}

export default function WidgetCode({ companyId }: { companyId: string }) {
  const [platform, setPlatform] = useState<Platform>('tilda')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timeout.current) clearTimeout(timeout.current)
  }, [])

  const scriptCode = `<script src="https://slotly-inky.vercel.app/widget.js" data-company-id="${companyId}"></script>`
  const nextCode = `<Script
  src="https://slotly-inky.vercel.app/widget.js"
  data-company-id="${companyId}"
  strategy="afterInteractive"
/>`

  const guides: Record<Platform, Guide> = {
    tilda: {
      label: 'Tilda',
      code: scriptCode,
      steps: [
        'Откройте страницу в Tilda, выберите «Добавить блок» → «Другое» → T123 «HTML-код».',
        'Разместите блок ближе к концу страницы и вставьте в него код из блока ниже.',
        'Сохраните блок и опубликуйте страницу. Для всего сайта добавьте T123 в общий футер.',
      ],
      note: 'В редакторе Tilda виджет может не отображаться. Проверяйте его на опубликованной странице.',
    },
    wordpress: {
      label: 'WordPress',
      code: scriptCode,
      steps: [
        'Установите плагин WPCode или откройте уже установленный менеджер вставки кода.',
        'Создайте HTML-сниппет и выберите автоматическую вставку в Site Wide Footer.',
        'Вставьте код, включите сниппет и откройте опубликованную страницу сайта.',
      ],
      note: 'Не редактируйте footer.php напрямую: обновление темы может удалить изменения.',
    },
    html: {
      label: 'HTML / React',
      code: scriptCode,
      steps: [
        'Откройте основной HTML-файл сайта. Для React/Vite это обычно index.html.',
        'Найдите закрывающий тег </body>.',
        'Вставьте код прямо перед </body>, сохраните файл и заново опубликуйте сайт.',
      ],
    },
    nextjs: {
      label: 'Next.js',
      code: nextCode,
      steps: [
        "Добавьте import Script from 'next/script' в начало файла app/layout.tsx.",
        'Вставьте компонент из блока ниже внутрь <body>, после основного содержимого.',
        'Сохраните изменения и заново разверните проект.',
      ],
      note: 'Для Next.js используйте компонент Script — обычный тег <script> нельзя вставлять в JSX как строку.',
    },
  }

  const guide = guides[platform]
  const previewUrl = `/widget?companyId=${encodeURIComponent(companyId)}&page=${encodeURIComponent('https://preview.slotly.local/')}`

  async function copyCode() {
    setError('')
    try {
      await navigator.clipboard.writeText(guide.code)
      setCopied(true)
      if (timeout.current) clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      setError('Не удалось скопировать код. Выделите его и скопируйте вручную.')
    }
  }

  function selectPlatform(value: Platform) {
    setPlatform(value)
    setCopied(false)
    setError('')
  }

  return (
    <div className="mt-5 space-y-6">
      <div>
        <h3 className="text-base font-semibold text-slate-900">Выберите платформу сайта</h3>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Покажем точное место для кода и шаги публикации
        </p>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Платформа сайта">
          {(Object.entries(guides) as [Platform, Guide][]).map(([value, item]) => (
            <button
              key={value}
              type="button"
              aria-pressed={platform === value}
              onClick={() => selectPlatform(value)}
              className={
                'min-h-10 rounded-lg border px-4 text-sm font-medium transition-colors ' +
                (platform === value
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900')
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <section className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-6" aria-live="polite">
        <div>
          <p className="font-mono text-xs text-slate-500">Инструкция · {guide.label}</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">Куда вставить код</h3>
          <ol className="mt-4 space-y-4">
            {guide.steps.map((step, index) => (
              <li key={step} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 text-sm leading-6 text-slate-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white font-mono text-xs text-slate-500">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          {guide.note && (
            <p className="mt-5 border-l-2 border-amber-500 pl-3 text-sm leading-6 text-slate-600">
              {guide.note}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-xs text-slate-400">Код для {guide.label}</span>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex min-h-8 items-center gap-2 rounded-md bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/15"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? 'Скопировано' : 'Копировать'}
              </button>
            </div>
            <pre tabIndex={0} aria-label={`Код установки виджета для ${guide.label}`} className="overflow-x-auto p-4 text-sm leading-7 text-emerald-300">
              <code>{guide.code}</code>
            </pre>
          </div>
          <a
            href={previewUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950"
          >
            Открыть тестовый виджет
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
        <div className="flex items-center gap-2 text-emerald-900">
          <CheckCircle2 size={18} aria-hidden="true" />
          <h3 className="font-semibold">Как проверить установку</h3>
        </div>
        <ol className="mt-3 grid gap-2 text-sm leading-6 text-emerald-950 sm:grid-cols-3">
          <li>1. Опубликуйте изменения сайта</li>
          <li>2. Откройте сайт в новой вкладке</li>
          <li>3. Найдите кнопку чата в правом нижнем углу</li>
        </ol>
        <p className="mt-3 text-sm text-emerald-900">
          Затем задайте вопрос и оставьте тестовый контакт — он должен появиться в разделе «Собранные лиды».
        </p>
      </section>

      <p role="status" aria-live="polite" className="text-sm text-slate-700">
        {error || (copied ? `Код для ${guide.label} скопирован.` : '')}
      </p>
    </div>
  )
}
