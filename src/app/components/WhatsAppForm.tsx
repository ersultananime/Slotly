'use client';

export default function WhatsAppForm({ mode }: { mode: 'order' | 'feedback' }) {
  const order = mode === 'order';
  const style = 'mt-2 block w-full rounded-lg border border-black/30 bg-white p-3 text-base font-normal';
  return (
    <form className="mt-4" onSubmit={(event) => {
      event.preventDefault();
      const field = event.currentTarget.elements.namedItem('message') as HTMLInputElement | HTMLTextAreaElement;
      const value = field.value.trim();
      if (!value) {
        field.setCustomValidity('Введите текст отзыва.');
        field.reportValidity();
        return;
      }
      const message = order
        ? `Здравствуйте! Хочу заказать настройку Slotly за 1 000 ₸. Мой сайт — ${value}. Понимаю, что сервис работает до 24 декабря 2026 года. Можно посмотреть демонстрацию?`
        : `Отзыв о Slotly\n${value}`;
      window.location.assign('https://wa.me/77774807671?text=' + encodeURIComponent(message));
    }}>
      <label className="block font-semibold">
        {order ? 'Сайт компании' : 'Что получилось и что стоит улучшить?'}
        {order
          ? <input className={style} required name="message" type="text" inputMode="url" maxLength={250}
              pattern={String.raw`(https?://)?[^\s/]+\.[^\s/]+(/\S*)?`} title="Укажите адрес сайта, например company.kz" placeholder="company.kz" />
          : <textarea className={style} required name="message" rows={3} maxLength={500}
              onInput={event => event.currentTarget.setCustomValidity('')} />}
      </label>
      <button type="submit" className="mt-4 min-h-12 rounded-lg bg-[#b9430f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#96360c]">
        {order ? 'Оформить заказ в WhatsApp' : 'Открыть отзыв в WhatsApp'}
      </button>
      <p className="mt-2 text-sm text-[#5f6a64]">Откроется черновик. Нажмите «Отправить» в WhatsApp.</p>
    </form>
  );
}
