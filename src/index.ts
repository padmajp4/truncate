export interface TruncateOptions {
  suffix?: string
  wordBoundary?: boolean
}

export function truncate(input: string, maxLength: number, options: TruncateOptions = {}): string {
  if (!Number.isFinite(maxLength) || maxLength <= 0) throw new RangeError('truncate: maxLength must be a finite number greater than 0')

  const { suffix = '...', wordBoundary = true } = options

  if (input.length <= maxLength) return input

  const limit = maxLength - suffix.length
  if (limit <= 0) return suffix.slice(0, maxLength)

  // No visible suffix — just hard slice, no word boundary needed
  if (!suffix) return input.slice(0, maxLength)

  if (!wordBoundary) return input.slice(0, limit) + suffix

  const truncated = input.slice(0, limit)

  // If we cut exactly at a word boundary, no need to trim further
  if (input[limit] === ' ' || limit >= input.length) {
    return truncated + suffix
  }

  const lastSpace = truncated.lastIndexOf(' ')
  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + suffix
}
