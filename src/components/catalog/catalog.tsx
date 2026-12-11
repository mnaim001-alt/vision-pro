import { useEffect, useState } from "react";
import { Simulator } from "@/components/catalog/simulator";
import {
  features,
  limits,
  nav,
  parts,
  principles,
  specs,
  sports,
  steps,
  targets,
} from "@/lib/catalog-content";

function useActiveSection() {
  const [active, setActive] = useState<string>(nav[0].id);
  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return active;
}

function jump(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Catalog() {
  const active = useActiveSection();

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-center justify-between py-3">
            <a
              href="#top"
              className="min-h-11 leading-tight"
              onClick={(event) => {
                event.preventDefault();
                jump("top");
              }}
            >
              <span className="block text-sm font-semibold">عینک انسداد بینایی</span>
              <span className="block font-mono text-xs text-copper-deep">ثبت اختراع شده</span>
            </a>
            <a
              href="/catalog/catalog.pdf"
              download="catalog-visual-occlusion-glasses.pdf"
              className="inline-flex min-h-11 items-center border border-ink px-4 text-sm"
            >
              دانلود PDF
            </a>
          </div>
          <nav className="flex gap-1 overflow-x-auto pb-2" aria-label="فهرست کاتالوگ">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  jump(item.id);
                }}
                className={
                  "inline-flex min-h-11 shrink-0 items-center border-b-2 px-3 text-sm " +
                  (active === item.id
                    ? "border-copper-deep font-semibold text-ink"
                    : "border-transparent text-muted")
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="bg-night text-paper">
          <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:py-24">
            <div className="md:col-span-5">
              <p className="font-mono text-xs tracking-widest text-copper">PATENTED INSTRUMENT</p>
              <h1 className="mt-4 text-4xl leading-tight font-extrabold md:text-6xl">عینک انسداد بینایی</h1>
              <p className="mt-3 text-lg text-paper/80">برای تحقیقات و تمرینات ورزشی</p>
              <p className="mt-2 font-mono text-sm text-paper/60">
                Visual occlusion glasses for sports research and training
              </p>
              <p className="mt-6 max-w-md text-base text-paper/85">
                عینک تمرینی–تحقیقاتی ثبت‌اختراع‌شده که با انسداد بینایی زمان‌بندی‌شده، توانایی
                تصمیم‌گیری، زمان واکنش و پیش‌بینی را هنگام اجرای مهارت می‌سنجد و تقویت می‌کند.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-paper/20 pt-6">
                <div>
                  <dt className="text-xs text-paper/60">شیشه</dt>
                  <dd className="mt-1 text-sm font-semibold">مات / شفاف الکتریکی</dd>
                </div>
                <div>
                  <dt className="text-xs text-paper/60">کنترل</dt>
                  <dd className="mt-1 text-sm font-semibold">وای‌فای محلی</dd>
                </div>
                <div>
                  <dt className="text-xs text-paper/60">پایش</dt>
                  <dd className="mt-1 text-sm font-semibold">ضربان قلب</dd>
                </div>
              </dl>
            </div>
            <figure className="bg-paper p-3 text-ink md:col-span-7">
              <img
                src="/catalog/finished.jpg"
                alt="نمونه تمام‌شده عینک انسداد بینایی؛ فریم ورزشی، برد، باتری و کش دور سر"
                width={1248}
                height={715}
                className="h-auto w-full"
              />
              <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3 text-sm">
                <span>نمونه تمام‌شده</span>
                <span className="font-mono text-xs text-copper-deep">ثبت اختراع شده</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="problem" className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۰۱ — مسئله</p>
          <h2 className="mt-3 max-w-3xl text-3xl leading-tight font-bold md:text-4xl">
            روش‌های قدیمی انسداد بینایی، برای زمین تمرین دقیق نیستند
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="flex flex-col gap-4 text-ink-soft md:col-span-7">
              <p>
                در ورزش رقابتی، به‌ویژه دروازه‌بانی، تصمیم درست و زمان‌بندی پیش‌بینی باید در شرایطی
                گرفته شود که معلوم نیست توپ کی و کجا می‌رسد. بخش بزرگی از این مهارت، استفاده به‌موقع
                از اطلاعات ادراکی است.
              </p>
              <p>
                پژوهش‌ها نشان داده‌اند انسداد بینایی — چه برای پیش‌بینی مکانی و چه زمانی — می‌تواند
                پیش‌بینی و زمان‌بندی بازیکن و دروازه‌بان را بهتر کند. اما ابزارهای رایج این کار را
                سخت و نادقیق می‌کنند: فیلم ویرایش‌شده، مقوا جلوی چشم، پرده، یا خاموش کردن چراغ سالن.
              </p>
              <p>
                عینک‌های قدیمی با لنز دیافراگمی هم سنگین‌اند، صدا می‌دهند، دیر می‌بندند و با تکرار
                مستهلک می‌شوند. برای تمرین تخصصی دروازه‌بانی در فوتبال، هندبال و هاکی، ابزار دقیق و
                قابل‌حمل در دسترس نبود.
              </p>
            </div>
            <ul className="flex flex-col gap-3 md:col-span-5">
              {limits.map((item) => (
                <li key={item.title} className="border border-line bg-foam p-4">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="invention" className="border-y border-line bg-foam">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-copper-deep">۰۲ — راه‌حل ثبت‌شده</p>
              <h2 className="mt-3 text-3xl leading-tight font-bold">عینکی که خودش دید را قطع و وصل می‌کند</h2>
            </div>
            <div className="flex flex-col gap-4 text-ink-soft md:col-span-8">
              <p>
                این اختراع ثبت‌شده، عینک استروبوسکوپی سبک و مقاومی است که روی چشم می‌نشیند. شیشه‌ها
                با جریان الکتریکی مات و شفاف می‌شوند و انسداد بینایی را در طول اجرای مهارت، با زمان‌بندی
                مشخص، ممکن می‌کنند.
              </p>
              <p>
                تواتر مات و شفاف شدن سه راه دارد: فرمان دستی مربی، برنامه نرم‌افزار که با وای‌فای به
                گیرنده برد می‌رسد، و تنظیم بر اساس سنسور ضربان قلب. علاوه بر زمان‌بندی وقفه، شدت تمرین
                هم بدون وسیله اضافه پایش می‌شود.
              </p>
              <p>
                نمونه‌های تجاری خارجی با کارایی نزدیک، حدود ۷۰۰ دلار قیمت داشته‌اند. این عینک
                ثبت‌اختراع‌شده علاوه بر انسداد دقیق، ضربان را لحظه‌ای می‌خواند و تواتر مشاهده را با
                شدت تمرین هماهنگ می‌کند؛ با تمرکز بر تمرین دروازه‌بانی.
              </p>
              <p className="text-sm text-muted">
                منطق تمرین آشناست: بعد از ارسال توپ، دید محدود شود تا ورزشکار محل فرود را پیش‌بینی کند.
                این‌جا همان منطق، بدون تاریک کردن سالن و با پنجره زمانی دقیق انجام می‌شود.
              </p>
            </div>
          </div>
        </section>

        <section id="prototype" className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۰۳ — نقشه شماتیک</p>
          <h2 className="mt-3 text-3xl font-bold">یک نما از نقشه نمونه ساخته‌شده</h2>
          <p className="mt-4 max-w-3xl text-ink-soft">
            نقشه شماتیک کناری، شیشه الکتریکی، کش دور سر، برد کنترل و منبع تغذیه را کنار هم نشان
            می‌دهد. تصویر بالای صفحه، همان عینک است بعد از تمام شدن ساخت.
          </p>
          <figure className="mt-10 border border-line bg-foam p-3 md:max-w-3xl">
            <img
              src="/catalog/side.jpg"
              alt="نقشه شماتیک نمای کناری عینک: فریم، برد، باتری و سیم روی کش"
              width={1100}
              height={1172}
              className="h-auto w-full bg-paper"
            />
            <figcaption className="px-1 pt-3 text-sm">
              <span className="font-mono text-xs text-copper-deep">نقشه ۱ · </span>
              شماتیک نمای کناری — تغذیه، برد و مسیر سیم
            </figcaption>
          </figure>
        </section>

        <section id="parts" className="border-t border-line bg-night text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="font-mono text-xs text-copper">۰۴ — قطعات نقشه</p>
            <h2 className="mt-3 text-3xl font-bold">پنج جزء عینک، همان شماره‌های نقشه</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {parts.map((part) => (
                <li key={part.n} className="border border-paper/20 p-5">
                  <p className="font-mono text-sm text-copper">{part.n}</p>
                  <h3 className="mt-2 text-xl font-semibold">{part.title}</h3>
                  <p className="mt-2 text-sm text-paper/75">{part.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۰۵ — قابلیت‌ها</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold">آنچه این عینک ثبت‌اختراع‌شده را جدا می‌کند</h2>
          <div className="mt-10 grid gap-px bg-line md:grid-cols-2">
            {features.map((item) => (
              <article key={item.n} className="bg-paper p-6">
                <p className="font-mono text-xs text-copper-deep">{item.n}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="training" className="border-y border-line bg-foam">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="font-mono text-xs text-copper-deep">۰۶ — منطق تمرین</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold">
              دیدنِ کمتر، به شرط زمان‌بندی، پیش‌بینی را دقیق‌تر می‌کند
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {principles.map((item) => (
                <article key={item.n} className="border border-line bg-paper p-5">
                  <p className="font-mono text-xs text-copper-deep">{item.n}</p>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {targets.map((item) => (
                <article key={item.title} className="p-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="simulator" className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۰۷ — شبیه‌ساز حالت‌ها</p>
          <h2 className="mt-3 text-3xl font-bold">چهار راه کنترلِ همان عینک</h2>
          <p className="mt-4 max-w-3xl text-ink-soft">
            شیشه یا با دست مربی عوض می‌شود، یا طبق برنامه زمانی، یا در پنجره‌های پروتکل آزمایش پرواز
            توپ، یا تند و کند با ضربان قلب. نمایش زیر اصل کار عینک ثبت‌اختراع‌شده است.
          </p>
          <div className="mt-8">
            <Simulator />
          </div>
        </section>

        <section id="sports" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="font-mono text-xs text-copper-deep">۰۸ — کجا به کار می‌آید</p>
            <h2 className="mt-3 text-3xl font-bold">از دروازه تا آزمایشگاه یادگیری حرکتی</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {sports.map((item) => (
                <article key={item.group} className="flex flex-col border border-line p-5">
                  <h3 className="text-xl font-semibold">{item.group}</h3>
                  <p className="mt-3 font-mono text-xs text-copper-deep">{item.items.join(" · ")}</p>
                  <p className="mt-4 text-sm text-ink-soft">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="study" className="bg-night text-paper">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="font-mono text-xs text-copper">۰۹ — یک روش اجرایی ثبت‌شده</p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight font-bold">
              انسداد در مراحل مختلف پرواز توپ، و دقت دریافت دروازه‌بان حرفه‌ای
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-12">
              <div className="flex flex-col gap-4 text-paper/80 md:col-span-7">
                <p>
                  دروازه‌بان عینک را می‌زند. توپ از فاصله ۵ متر پرتاب می‌شود و حدود ۶ ثانیه در پرواز
                  است. نرم‌افزار روی لپ‌تاپ، زمان مات شدن را به عینک می‌فرستد.
                </p>
                <p>
                  آزمایش سه مرحله دارد: از کل شش ثانیه، یک‌بار دو ثانیه اول، یک‌بار دو ثانیه میانی، و
                  یک‌بار دو ثانیه پایانی مسدود می‌شود. موفقیت دریافت در هر مرحله ثبت و مقایسه می‌شود.
                </p>
                <p>
                  نتیجه این اجرا: اطلاعات یک‌سوم میانی مسیر، مهم‌ترین داده را برای دریافت توپ می‌دهد.
                  تمرین بعدی روی تقویت پیش‌بینی و زمان واکنش بنا می‌شود، با تأکید بر همان بخش میانی و
                  انسداد در مراحل مختلف پرواز.
                </p>
              </div>
              <ol className="flex flex-col gap-3 md:col-span-5">
                {[
                  ["فاصله پرتاب", "۵ متر"],
                  ["زمان پرواز", "۶ ثانیه"],
                  ["پنجره‌ها", "ابتدا · میانه · پایان"],
                  ["فرمان", "نرم‌افزار لپ‌تاپ، وای‌فای"],
                  ["یافته", "یک‌سوم میانی، تعیین‌کننده است"],
                ].map(([label, value]) => (
                  <li key={label} className="flex items-baseline justify-between gap-4 border-b border-paper/20 pb-3">
                    <span className="text-sm text-paper/60">{label}</span>
                    <span className="text-sm font-semibold">{value}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="compare" className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۱۰ — نسبت به قبل</p>
          <h2 className="mt-3 text-3xl font-bold">چرا روش‌های قبلی جای این عینک را نمی‌گیرند</h2>
          <div className="mt-8 overflow-hidden border border-line">
            <div className="hidden grid-cols-5 bg-ink text-sm text-paper md:grid">
              {["روش", "دقت زمانی", "روی زمین", "سبکی", "پایش و کنترل"].map((cell) => (
                <div key={cell} className="px-3 py-3 font-medium">
                  {cell}
                </div>
              ))}
            </div>
            {[
              ["مقوا یا پرده", "پایین", "سخت", "—", "ندارد"],
              ["خاموشی سالن", "پایین", "فقط فضای بسته", "—", "ندارد"],
              ["ویدئوی ویرایش‌شده", "متوسط", "نه؛ آزمایشگاهی", "—", "ندارد"],
              ["عینک دیافراگمی", "متوسط و کند", "بله، با صدا", "سنگین", "معمولاً ندارد"],
              ["این عینک ثبت‌شده", "کسری از ثانیه", "بله", "طلق سبک و نشکن", "ضربان + وای‌فای"],
            ].map((row, index) => (
              <div
                key={row[0]}
                className={
                  "grid gap-1 border-t border-line px-3 py-4 md:grid-cols-5 md:items-center md:gap-0 md:py-3 " +
                  (index === 4 ? "bg-foam" : "bg-paper")
                }
              >
                {row.map((cell, cellIndex) => (
                  <p
                    key={cell}
                    className={
                      cellIndex === 0
                        ? "font-semibold"
                        : "text-sm text-ink-soft md:text-ink"
                    }
                  >
                    <span className="ml-2 font-mono text-xs text-muted md:hidden">
                      {["", "زمان", "مکان", "وزن", "کنترل"][cellIndex]}
                    </span>
                    {cell}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="specs" className="border-t border-line bg-foam">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-copper-deep">۱۱ — برگه مشخصات</p>
              <h2 className="mt-3 text-3xl font-bold">خلاصه فنی</h2>
              <p className="mt-4 text-sm text-ink-soft">
                اعداد بالینیِ ادعانشده در شرح اختراع این‌جا نیامده است. هر ردیف از خود سند اختراع و
                نمونه ساخته‌شده است.
              </p>
              <a
                href="/catalog/catalog.pdf"
                download="catalog-visual-occlusion-glasses.pdf"
                className="no-print mt-6 inline-flex min-h-11 items-center border border-ink px-4 text-sm"
              >
                دانلود PDF
              </a>
            </div>
            <dl className="md:col-span-8">
              {specs.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-line py-4 md:grid-cols-12">
                  <dt className="text-sm text-muted md:col-span-4">{label}</dt>
                  <dd className="font-medium md:col-span-8">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs text-copper-deep">۱۲ — به‌کارگیری</p>
          <h2 className="mt-3 text-3xl font-bold">چهار قدم روی زمین تمرین</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n} className="border-t border-ink pt-4">
                <p className="font-mono text-sm text-copper-deep">{step.n}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact" className="border-t border-line bg-night text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs text-copper">تماس</p>
            <p className="mt-3 text-lg font-semibold">عینک انسداد بینایی</p>
            <p className="mt-2 text-sm text-paper/70">
              برای سفارش، همکاری پژوهشی یا جزئیات این اختراع ثبت‌شده تماس بگیرید.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:col-span-7">
            <a href="tel:09153136563" dir="ltr" className="min-h-11 text-2xl font-semibold">
              0915 313 6563
            </a>
            <a href="mailto:mnaim001@gmail.com" dir="ltr" className="min-h-11 font-mono text-lg text-copper">
              mnaim001@gmail.com
            </a>
            <a
              href="/catalog/catalog.pdf"
              download="catalog-visual-occlusion-glasses.pdf"
              className="no-print inline-flex min-h-11 w-fit items-center bg-paper px-4 text-sm text-ink"
            >
              دانلود کاتالوگ PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
