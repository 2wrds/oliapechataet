import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { CheckCircle2, FileUp, Paperclip, X } from 'lucide-react';
import { FILAMENT_COLORS } from '../data/products';

const COLOR_OPTIONS = Object.values(FILAMENT_COLORS);

interface SubmittedCustomOrder {
  requestNumber: string;
  name: string;
  contact: string;
  colorName: string;
  description: string;
  fileName: string | null;
}

export function CustomOrderSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColorId, setSelectedColorId] = useState(COLOR_OPTIONS[1].id);
  const [customColorNote, setCustomColorNote] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedCustomOrder | null>(
    null,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedColor =
    COLOR_OPTIONS.find((c) => c.id === selectedColorId) ?? COLOR_OPTIONS[0];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setUploadedFile(file);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  const clearFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !description.trim()) {
      setFormError('Пожалуйста, заполните имя, контакт и описание изделия.');
      return;
    }

    setFormError(null);
    const num = Math.floor(100 + Math.random() * 899);
    const chosenColorLabel = customColorNote.trim()
      ? `${selectedColor.name} (${customColorNote.trim()})`
      : selectedColor.name;

    setSubmittedOrder({
      requestNumber: `ИЗ-${num}`,
      name: name.trim(),
      contact: contact.trim(),
      colorName: chosenColorLabel,
      description: description.trim(),
      fileName: uploadedFile ? uploadedFile.name : null,
    });
  };

  const handleNewRequest = () => {
    setSubmittedOrder(null);
    setName('');
    setContact('');
    setDescription('');
    setCustomColorNote('');
    clearFile();
  };

  return (
    <section
      id="custom-order"
      className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left copy column */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-[13px] font-medium text-[#877E75]">
              Персональная печать · По фото, эскизу или 3D-файлу
            </p>
            <h2 className="font-display text-3xl leading-[1.12] font-medium tracking-tight text-[#1F1B18] sm:text-4xl">
              Есть идея? Давайте воплотим её в пластике
            </h2>
            <p className="text-base leading-relaxed text-[#5C544D]">
              Напечатаем деталь по вашей 3D-модели (STL, OBJ, 3MF), адаптируем
              органайзер под точные размеры вашего ящика или создадим уникальный
              подарок по фотографии.
            </p>

            <div className="space-y-4 border-t border-[#E5DFD5] pt-6 text-sm text-[#5C544D]">
              <div>
                <p className="font-semibold text-[#1F1B18]">
                  Что можно приложить к заявке
                </p>
                <p className="mt-1">
                  Фотографию предмета, эскиз от руки, ссылку на референс или готовую
                  модель в форматах STL / OBJ / 3MF.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#1F1B18]">Сроки и оценка</p>
                <p className="mt-1">
                  Ответим в течение дня, подскажем оптимальный пластик, оттенок и
                  рассчитаем точную стоимость до начала печати.
                </p>
              </div>
            </div>
          </div>

          {/* Right interactive form column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E5DFD5] bg-[#FFFFFF] p-6 sm:p-8">
              {submittedOrder ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#5E6D55]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#5E6D55]">
                        Заявка № {submittedOrder.requestNumber} принята
                      </p>
                      <h3 className="font-display text-2xl font-medium text-[#1F1B18]">
                        Спасибо, {submittedOrder.name}! Мы получили вашу идею
                      </h3>
                      <p className="text-sm leading-relaxed text-[#5C544D]">
                        Мастер посмотрит описание и свяжется с вами по контакту{' '}
                        <span className="font-medium text-[#1F1B18]">
                          {submittedOrder.contact}
                        </span>{' '}
                        в течение рабочего дня, чтобы уточнить детали и согласовать
                        расчёт.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-lg border border-[#EFE9DF] bg-[#FAF8F5] p-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#877E75]">Выбранный оттенок</span>
                      <span className="font-medium text-[#1F1B18]">
                        {submittedOrder.colorName}
                      </span>
                    </div>
                    {submittedOrder.fileName && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#877E75]">Прикреплённый файл</span>
                        <span className="truncate font-medium text-[#1F1B18]">
                          {submittedOrder.fileName}
                        </span>
                      </div>
                    )}
                    <div className="border-t border-[#E5DFD5] pt-2">
                      <span className="text-xs text-[#877E75]">Описание идеи:</span>
                      <p className="mt-1 text-[#3F3832]">
                        {submittedOrder.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNewRequest}
                    className="min-h-[42px] cursor-pointer rounded-lg border border-[#D9D0C3] px-5 py-2 text-sm font-medium text-[#1F1B18] transition-colors hover:border-[#2E2620] hover:bg-[#F3EFE8]"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="custom-name"
                        className="mb-1.5 block text-sm font-medium text-[#1F1B18]"
                      >
                        Имя
                      </label>
                      <input
                        id="custom-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Например, Екатерина"
                        className="min-h-[44px] w-full rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="custom-contact"
                        className="mb-1.5 block text-sm font-medium text-[#1F1B18]"
                      >
                        Контакт для связи
                      </label>
                      <input
                        id="custom-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Telegram, телефон или e-mail"
                        className="min-h-[44px] w-full rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-description"
                      className="mb-1.5 block text-sm font-medium text-[#1F1B18]"
                    >
                      Описание желаемого изделия
                    </label>
                    <textarea
                      id="custom-description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Расскажите, что вы хотите напечатать, какие примерные размеры и для каких задач будет использоваться вещь..."
                      className="w-full rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Color Selection */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#1F1B18]">
                        Желаемый цвет
                      </span>
                      <span className="text-xs text-[#5C544D]">
                        {selectedColor.name}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {COLOR_OPTIONS.map((color) => {
                        const active = color.id === selectedColorId;
                        return (
                          <button
                            key={color.id}
                            type="button"
                            onClick={() => setSelectedColorId(color.id)}
                            aria-pressed={active}
                            title={color.name}
                            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#2E2620] bg-[#F3EFE8] text-[#1F1B18]'
                                : 'border-[#E5DFD5] bg-[#FFFFFF] text-[#5C544D] hover:border-[#C9BFAF]'
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#CFC6B8]"
                              style={{ backgroundColor: color.hex }}
                              aria-hidden="true"
                            />
                            <span className="whitespace-nowrap">{color.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <input
                      type="text"
                      value={customColorNote}
                      onChange={(e) => setCustomColorNote(e.target.value)}
                      aria-label="Уточнение по цвету или текстуре"
                      placeholder="Если нужен другой оттенок или сочетание цветов — уточните здесь (необязательно)"
                      className="min-h-[40px] w-full rounded-lg border border-[#E5DFD5] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <span className="mb-1.5 block text-sm font-medium text-[#1F1B18]">
                      Фотография или файл 3D-модели
                    </span>
                    <input
                      ref={fileInputRef}
                      id="custom-file"
                      type="file"
                      accept="image/*,.stl,.obj,.3mf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />

                    {uploadedFile ? (
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] p-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {previewUrl ? (
                            <img
                              src={previewUrl}
                              alt="Предпросмотр загруженного эскиза"
                              className="h-12 w-12 shrink-0 rounded-md object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#EAE4DA] text-[#5C544D]">
                              <Paperclip className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#1F1B18]">
                              {uploadedFile.name}
                            </p>
                            <p className="tabular-nums text-xs text-[#877E75]">
                              {(uploadedFile.size / 1024).toFixed(0)} КБ
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={clearFile}
                          aria-label="Удалить файл"
                          className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-lg text-[#5C544D] transition-colors hover:bg-[#EAE4DA] hover:text-[#1F1B18]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="custom-file"
                        className="flex min-h-[84px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#C9BFAF] bg-[#FAF8F5] px-4 py-4 text-center transition-colors hover:border-[#2E2620] hover:bg-[#F3EFE8]"
                      >
                        <FileUp
                          className="h-5 w-5 text-[#5C544D]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#1F1B18]">
                          Выберите файл с устройства
                        </span>
                        <span className="text-xs text-[#877E75]">
                          JPG, PNG, WEBP или 3D-модель (STL, OBJ, 3MF)
                        </span>
                      </label>
                    )}
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#D8B4A6] bg-[#FDF4F0] px-3.5 py-2.5 text-sm text-[#8F3F2B]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="min-h-[46px] w-full cursor-pointer rounded-lg bg-[#2E2620] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#1F1B18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620] sm:w-auto"
                    >
                      Отправить заявку
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
