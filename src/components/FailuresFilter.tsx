export interface FailuresFilterProps {
  showFailuresOnly: boolean
  onChange: (showFailuresOnly: boolean) => void
}

/**
 * Shell for the "failures only" toggle above the contrast matrix.
 */
export function FailuresFilter({ showFailuresOnly, onChange }: FailuresFilterProps) {
  return (
    <label>
      <input
        type="checkbox"
        checked={showFailuresOnly}
        onChange={(event) => onChange(event.target.checked)}
      />
      Show failures only
    </label>
  )
}
