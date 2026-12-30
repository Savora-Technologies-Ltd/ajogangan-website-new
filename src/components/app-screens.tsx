import { appScreens } from "@/content/site";
import { AppScreen, PhoneFrame } from "./phone";

/** Four screens side by side. The long ones scroll inside their phone as the page scrolls. Below desktop width they become a row to swipe through. */
export function AppScreens() {
  return (
    <section className="bg-white pb-20 pt-4 md:pb-28">
      <div className="wrap flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className="headline">{appScreens.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
        <p className="max-w-[26rem] text-lg text-moss">{appScreens.text}</p>
      </div>
      <div className="phones mt-10 lg:wrap md:mt-14" data-reveal>
        <div role="region" aria-label="App screens" tabIndex={0} className="snap-x snap-mandatory overflow-x-auto bg-fog py-10 lg:snap-none lg:overflow-visible lg:rounded-[2rem] lg:py-14">
          <ul className="flex w-max gap-5 px-[clamp(1.25rem,4vw,3.5rem)] md:gap-8 lg:grid lg:w-auto lg:grid-cols-4 lg:px-12">
            {appScreens.items.map((item) => (
              <li key={item.title} className="w-[min(68vw,16.5rem)] snap-center lg:w-auto">
                <PhoneFrame><AppScreen screen={item.screen} className="scroll-with-page" sizes="(min-width: 1024px) 260px, 68vw" /></PhoneFrame>
                <h3 className="mt-7 text-2xl font-bold leading-tight tracking-tight">{item.title}</h3>
                <p className="mt-2 text-moss">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
