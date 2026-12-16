/**
 * Sharp 0px architectural L-shaped corner brackets that highlight on group hover.
 */
export function CornerBrackets() {
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-primary opacity-0 transition-all duration-300 group-hover:opacity-100" />
      <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-primary opacity-0 transition-all duration-300 group-hover:opacity-100" />
      <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-primary opacity-0 transition-all duration-300 group-hover:opacity-100" />
      <span className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-primary opacity-0 transition-all duration-300 group-hover:opacity-100" />
    </span>
  );
}
