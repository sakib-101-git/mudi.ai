import type { VoiceScript } from '../types'

/**
 * Scripted voice examples played by the simulated voice flow. There is no speech recognition in this prototype.
 *
 * Dialect lines are unverified placeholders written for the demo.
 * A native speaker on the team must check every `heard` line before submission.
 */
export const voiceScripts: VoiceScript[] = [
  {
    id: 'standard',
    dialect: 'standard',
    heard: 'রহিমকে দুইশো টাকা বাকি দিলাম, দুই কেজি চাল',
    normalised: 'রহিম উদ্দিনকে ৳২০০ বাকি — চাল ২ কেজি',
    gloss: 'Gave Rahim ৳200 on credit, 2 kg rice',
    parsed: { customer: { bn: 'রহিম উদ্দিন', en: 'Rahim Uddin' }, customerId: 'rahim', amount: 200, type: 'baki', item: { bn: 'চাল ২ কেজি', en: 'Rice 2 kg' } },
  },
  {
    id: 'dhakaiya',
    dialect: 'dhakaiya',
    // TODO(dialect): verify with native speaker
    heard: 'সুমন ভাইরে তিনশো টেকার তেল বাকিতে দিছি',
    normalised: 'সুমন দাসকে ৳৩০০ বাকি — সয়াবিন তেল',
    gloss: 'Gave Suman bhai ৳300 of oil on credit',
    parsed: { customer: { bn: 'সুমন দাস', en: 'Suman Das' }, customerId: 'suman', amount: 300, type: 'baki', item: { bn: 'সয়াবিন তেল', en: 'Soybean oil' } },
  },
  {
    id: 'chatgaiya',
    dialect: 'chatgaiya',
    // TODO(dialect): verify with native speaker
    heard: 'জসিম ভাইয়ে আজিয়া পাঁচশ টিয়া জমা দিয়ে',
    normalised: 'জসিম মিয়া ৳৫০০ জমা দিয়েছেন',
    gloss: 'Jasim bhai paid ৳500 today',
    parsed: { customer: { bn: 'জসিম মিয়া', en: 'Jasim Mia' }, customerId: 'jasim', amount: 500, type: 'joma' },
  },
]
