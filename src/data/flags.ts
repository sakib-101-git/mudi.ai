/**
 * Landing-page sections that stay hidden until they have real content, so the live site never shows
 * empty placeholders. Flip a flag to true once its TODO is done.
 */
export const flags = {
  /** Demo video section. TODO(video): add the recorded demo in src/landing/VideoTeaser.tsx first. */
  showVideo: false,
  /** Field interviews section. TODO(research): add real, consented quotes in src/landing/Validation.tsx first. */
  showValidation: false,
} as const
