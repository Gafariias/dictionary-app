import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { isDark, toggle } = useTheme()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={toggle}
      className="group flex cursor-pointer items-center gap-3 rounded-full p-1 focus-visible:outline-2 focus-visible:outline-arrow"
    >
      <span
        aria-hidden="true"
        className="flex h-5 w-10 items-center rounded-full bg-theme px-[3px] transition-colors group-hover:bg-player group-aria-checked:bg-player motion-reduce:transition-none"
      >
        <span className="size-3.5 rounded-full bg-white transition-transform group-aria-checked:translate-x-5 motion-reduce:transition-none" />
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 22 22"
        className="size-5 fill-none stroke-theme stroke-[1.5] group-aria-checked:stroke-player"
      >
        <path
          strokeLinejoin="round"
          d="M1 10.449a10.544 10.544 0 0 0 19.993 4.686C11.544 15.135 6.858 10.448 6.858 1A10.545 10.545 0 0 0 1 10.449Z"
        />
      </svg>
    </button>
  )
}
