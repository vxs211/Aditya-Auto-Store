import { shopConfig } from "@/lib/config";

const MESSAGE = `Hello ${shopConfig.site.name}, I have a question about your products.`;

export function WhatsAppButton() {
  const number = shopConfig.contact.whatsapp;
  if (!number) return null;

  return (
    <a
      id="whatsapp-button"
      aria-label="Chat on WhatsApp"
      className="fixed right-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-40 lg:right-5 lg:bottom-5 group bar-round flex h-11 min-w-11 items-center justify-center bg-[#25D366] px-0 lg:h-14 lg:min-w-14 text-white shadow-lg transition-[background-color,box-shadow] outline-none hover:bg-[#1ebe5a] hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      href={`https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(MESSAGE)}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s] motion-reduce:hidden"
      />
      <svg
        aria-hidden="true"
        className="size-5 shrink-0 lg:size-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 group-focus-visible:-rotate-12 motion-reduce:transform-none"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
      </svg>
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap opacity-0 transition-[max-width,margin,opacity] duration-300 ease-(--ease-out-soft) group-hover:ml-2 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-40 group-focus-visible:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
