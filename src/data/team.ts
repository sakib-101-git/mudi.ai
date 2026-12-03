import type { L10n } from '../types'

export interface TeamMember {
  name: L10n
  role: L10n
}

// TODO(team): replace every placeholder with real names and roles before submission (2–4 members).
export const team: TeamMember[] = [
  { name: { bn: '[সদস্য ১]', en: '[Member 1]' }, role: { bn: '[ভূমিকা]', en: '[Role]' } },
  { name: { bn: '[সদস্য ২]', en: '[Member 2]' }, role: { bn: '[ভূমিকা]', en: '[Role]' } },
  { name: { bn: '[সদস্য ৩]', en: '[Member 3]' }, role: { bn: '[ভূমিকা]', en: '[Role]' } },
  { name: { bn: '[সদস্য ৪]', en: '[Member 4]' }, role: { bn: '[ভূমিকা]', en: '[Role]' } },
]
