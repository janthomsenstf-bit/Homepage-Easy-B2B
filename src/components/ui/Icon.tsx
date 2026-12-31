import { ICONS, type IconName } from '@/lib/icons'

/** Kleines Linien-Icon in der Textfarbe. Rein schmückend, der Text daneben trägt die Bedeutung. */
export default function Icon({ name, groesse = 22 }: { name: IconName; groesse?: number }) {
  return (
    <svg
      width={groesse} height={groesse} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  )
}
