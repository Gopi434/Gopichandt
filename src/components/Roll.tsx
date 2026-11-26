/**
 * Button label with the "text roll" hover: the label slides up and out while a second copy, in the contrasting colour
 * (set per button with --roll-c in styles.css), rises in from below. The second copy is hidden from screen readers.
 */
export default function Roll({ children }: { children: string }) {
  return (
    <span className="rl">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
