// Brand mark styled as a hanko, the red ink seal used to sign documents in Japan. 旅 means "travel".
export default function Hanko({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-shu font-mincho text-lg leading-none text-washi shadow-[inset_0_0_0_2px_rgb(248_243_238/0.35)] ${className}`}
    >
      旅
    </span>
  )
}
