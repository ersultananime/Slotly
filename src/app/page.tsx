import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import './landing.css';
import WhatsAppForm from './components/WhatsAppForm';
import ChatWidgetDemo from './components/ChatWidgetDemo';

const conversation = [
  'Вы выезжаете за пределы Алматы?',
  'Да, мастер работает и в области. Оставьте контакт, чтобы уточнить стоимость выезда.',
  'Хочу уточнить цену. Мой Telegram — @example.',
];

const steps = [
  ['01', 'Добавьте сайт', 'Slotly прочитает до пяти публичных страниц и подготовит черновик базы знаний.'],
  ['02', 'Проверьте информацию', 'Вы решаете, какие ответы увидят посетители, и сохраняете только подтверждённый текст.'],
  ['03', 'Установите виджет', 'Скопируйте код на сайт и следите за новыми обращениями в личном кабинете.'],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#18201c]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#18201c]"
      >
        Перейти к основному содержимому
      </a>

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f5f0]/95 backdrop-blur-sm">
        <nav
          aria-label="Главная навигация"
          className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-[-0.02em]">
            <Image src="/logo.jpeg" alt="" width={34} height={34} className="rounded-lg" priority />
            <span className="text-lg">Slotly</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm text-[#53605a] md:flex">
            <a href="#capabilities" className="transition-colors hover:text-[#18201c]">Возможности</a>
            <a href="#how" className="transition-colors hover:text-[#18201c]">Как работает</a>
            <a href="#pricing" className="transition-colors hover:text-[#18201c]">Тариф</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/login" className="px-2 py-2 text-sm font-semibold text-[#53605a] hover:text-[#18201c]">
              Войти
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#b9430f] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#96360c] motion-safe:active:scale-[0.96]"
            >
              <span className="sm:hidden">Начать</span>
              <span className="hidden sm:inline">Начать бесплатно</span>
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        </nav>
      </header>

      <main id="content">
        <section className="slotly-hero">
          <div className="slotly-stage">
            <div className="slotly-copy">
              <p className="slotly-kicker">ИИ-консультант для сайта</p>
              <h1>Вы офлайн.<br />Сайт <em>отвечает.</em></h1>
              <p className="slotly-description">Slotly отвечает на вопросы по материалам вашего сайта и собирает заявки, пока вы заняты.</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/register" className="slotly-primary">
                  Начать бесплатно <ArrowRight aria-hidden size={18} />
                </Link>
                <a href="#demo" className="py-3 font-medium underline underline-offset-4">Попробовать чат</a>
              </div>
              <a href="#pricing" className="slotly-price">Заказать настройку за 1 000 ₸ ↗</a>
              <p className="mt-2 text-sm text-[#bdc9c3]">Доступ до 24 декабря 2026 года</p>
            </div>
            <div id="demo" className="slotly-demo">
              <div className="slotly-orbit" aria-hidden="true" />
              <div className="slotly-bot" aria-hidden="true">
                <div className="slotly-head">
                  <div className="slotly-visor"><i /><i /><b /></div>
                </div>
                <span /><span />
              </div>
              <ChatWidgetDemo />
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="text-sm font-semibold text-[#a13a0c]">Пример для сервисного центра</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Как вопрос становится заявкой</h2>
              <p className="mt-5 max-w-md leading-7 text-[#53605a]">Когда нужна помощь мастера, Slotly предлагает оставить контакт. После отправки формы заявка появится в вашем кабинете.</p>
            </div>
            <div className="slotly-example">
              {conversation.map(line => <p key={line}>{line}</p>)}
              <div><strong>Заявка на выезд</strong><span>@example</span></div>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 bg-[#1d2722] text-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#f2a071]">Запуск без сложной настройки</p>
                <h2 className="mt-4 text-3xl font-bold leading-[1.16] tracking-[-0.03em] text-balance sm:text-4xl">От ссылки до первого ответа</h2>
              </div>
              <p className="max-w-[64ch] leading-7 text-[#bec8c2] lg:justify-self-end">
                Информация не публикуется автоматически. Сначала вы проверяете текст, затем устанавливаете виджет и только после этого принимаете обращения.
              </p>
            </div>

            <ol className="slotly-steps">
              {steps.map(([number, title, text], index) => (
                <li key={number} className={'py-8 lg:px-7 ' + (index > 0 ? 'border-t border-white/20 lg:border-s lg:border-t-0' : 'lg:ps-0')}>
                  <span>{number}</span>
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-3 leading-7 text-[#bec8c2] text-pretty">{text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 overflow-x-auto rounded-lg border border-white/15 bg-black/20 p-5 font-mono text-sm leading-7 text-[#d9e1dc]">
              <code className="whitespace-nowrap">&lt;script src=&quot;https://slotly-inky.vercel.app/widget.js&quot; data-company-id=&quot;...&quot;&gt;&lt;/script&gt;</code>
            </div>
          </div>
        </section>

        <section className="border-b border-black/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
            <div>
              <ShieldCheck aria-hidden="true" className="size-8 text-[#a13a0c]" strokeWidth={1.8} />
              <h2 className="mt-6 max-w-lg text-3xl font-bold leading-[1.16] tracking-[-0.03em] text-balance sm:text-4xl">
                Консультант не придумывает условия компании
              </h2>
              <p className="mt-5 max-w-[62ch] leading-7 text-[#5f6a64] text-pretty">
                Если ответа нет в базе знаний, Slotly честно сообщает об этом и предлагает посетителю оставить контакт. Цены и обещания не подставляются автоматически.
              </p>
            </div>

            <div className="border-s-2 border-[#b9430f] ps-6 sm:ps-8">
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#a13a0c]">Подходит для</p>
              <p className="mt-4 text-xl leading-8 text-[#28332d] text-pretty">
                Сервисных компаний, агентств, онлайн-школ, клиник и небольших команд, которым важно быстро ответить на типовой вопрос и не потерять обращение.
              </p>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-24">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Настройка под ваш сайт</h2>
              <p className="mt-4 text-4xl font-bold">1 000 ₸ <span className="text-base font-medium">один раз</span></p>
              <p className="mt-5 leading-7">Подготовим ответы по материалам вашего сайта, покажем работу чата и отправим код с инструкцией по установке.</p>
              <p className="mt-3 leading-7">Учебная версия работает до 24 декабря 2026 года. Самостоятельная настройка бесплатна.</p>
            </div>

            <div>
              <p className="mb-5 leading-7">Отправьте ссылку на сайт. После демонстрации согласуем заказ и пришлём реквизиты Kaspi в WhatsApp. Оплату подтвердим вручную в том же чате.</p>
              <WhatsAppForm mode="order" />
              <details id="feedback" className="mt-7 border-t border-black/15 pt-5">
                <summary className="cursor-pointer font-semibold text-[#a13a0c]">Оставить отзыв о Slotly</summary>
                <WhatsAppForm mode="feedback" />
              </details>
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 bg-[#ece8df]">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:py-20">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold leading-[1.16] tracking-[-0.03em] text-balance sm:text-4xl">
                Проверьте Slotly на своём сайте
              </h2>
              <p className="mt-3 text-[#5f6a64]">Создайте консультанта, задайте ему реальные вопросы и решите, подходит ли он вашей команде.</p>
            </div>
            <Link
              href="/register"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#18201c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2b3731] motion-safe:active:scale-[0.96]"
            >
              Создать консультанта
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-[#f7f5f0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-[#68736d] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5 text-[#28332d]">
            <Image src="/logo.jpeg" alt="" width={28} height={28} className="rounded-md" />
            <span className="font-semibold">Slotly</span>
          </div>
          <a className="slotly-back" href="#content">Вернуться к чату ↑</a>
          <p>© 2026 Slotly</p>
        </div>
      </footer>
    </div>
  );
}
