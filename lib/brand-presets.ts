export type BrandPreset = {
    name: string
    domain: string
    /** simpleicons.org slug — omit when the brand has no Simple Icons asset; favicon is used instead. */
    iconSlug?: string
    brandColor: string
    aliases?: string[]
}

/**
 * Curated list of popular subscription services. Used to auto-suggest a
 * domain, brand colour, and icon when the user types a service name.
 *
 * Adding a service is as simple as appending another entry — no asset bundling
 * required. Logos render via the `simpleicons` CDN at runtime.
 */
export const BRAND_PRESETS: BrandPreset[] = [
    { name: 'Netflix', domain: 'netflix.com', iconSlug: 'netflix', brandColor: '#E50914' },
    { name: 'Spotify', domain: 'spotify.com', iconSlug: 'spotify', brandColor: '#1DB954' },
    { name: 'Apple TV+', domain: 'tv.apple.com', iconSlug: 'appletv', brandColor: '#000000', aliases: ['apple tv', 'appletv'] },
    { name: 'Apple Music', domain: 'music.apple.com', iconSlug: 'applemusic', brandColor: '#FA243C' },
    { name: 'iCloud+', domain: 'icloud.com', iconSlug: 'icloud', brandColor: '#3693F3', aliases: ['icloud'] },
    { name: 'Disney+', domain: 'disneyplus.com', iconSlug: 'disneyplus', brandColor: '#0E47BA', aliases: ['disney plus', 'disney'] },
    { name: 'HBO Max', domain: 'max.com', iconSlug: 'max', brandColor: '#002BE7', aliases: ['max', 'hbo'] },
    { name: 'YouTube Premium', domain: 'youtube.com', iconSlug: 'youtube', brandColor: '#FF0000', aliases: ['youtube'] },
    { name: 'Prime Video', domain: 'primevideo.com', brandColor: '#00A8E1', aliases: ['prime', 'amazon', 'prime video'] },
    { name: 'Hulu', domain: 'hulu.com', iconSlug: 'hulu', brandColor: '#1CE783' },
    { name: 'Paramount+', domain: 'paramountplus.com', iconSlug: 'paramountplus', brandColor: '#0064FF', aliases: ['paramount'] },
    { name: 'Peacock', domain: 'peacocktv.com', iconSlug: 'peacock', brandColor: '#000000' },
    { name: 'Crunchyroll', domain: 'crunchyroll.com', iconSlug: 'crunchyroll', brandColor: '#F47521' },
    { name: 'Twitch', domain: 'twitch.tv', iconSlug: 'twitch', brandColor: '#9146FF' },

    { name: 'ChatGPT', domain: 'openai.com', iconSlug: 'openai', brandColor: '#10A37F', aliases: ['openai', 'chat gpt'] },
    { name: 'Claude', domain: 'anthropic.com', iconSlug: 'anthropic', brandColor: '#D97757' },
    { name: 'Cursor', domain: 'cursor.com', iconSlug: 'cursor', brandColor: '#FFFFFF' },
    { name: 'GitHub', domain: 'github.com', iconSlug: 'github', brandColor: '#FFFFFF' },
    { name: 'Vercel', domain: 'vercel.com', iconSlug: 'vercel', brandColor: '#FFFFFF' },
    { name: 'Linear', domain: 'linear.app', iconSlug: 'linear', brandColor: '#5E6AD2' },
    { name: 'Figma', domain: 'figma.com', iconSlug: 'figma', brandColor: '#F24E1E' },
    { name: 'Framer', domain: 'framer.com', iconSlug: 'framer', brandColor: '#FFFFFF' },
    { name: 'Notion', domain: 'notion.so', iconSlug: 'notion', brandColor: '#FFFFFF' },
    { name: 'Slack', domain: 'slack.com', iconSlug: 'slack', brandColor: '#4A154B' },
    { name: 'Dropbox', domain: 'dropbox.com', iconSlug: 'dropbox', brandColor: '#0061FF' },
    { name: 'Google One', domain: 'one.google.com', iconSlug: 'googleone', brandColor: '#4285F4', aliases: ['google one'] },
    { name: 'Google Drive', domain: 'drive.google.com', brandColor: '#4285F4', aliases: ['gdrive'] },
    { name: 'Google Workspace', domain: 'workspace.google.com', brandColor: '#4285F4', aliases: ['g suite'] },
    { name: 'Microsoft 365', domain: 'microsoft.com', iconSlug: 'microsoft', brandColor: '#F25022', aliases: ['office 365', 'microsoft 365'] },
    { name: '1Password', domain: '1password.com', iconSlug: '1password', brandColor: '#0572EC' },
    { name: 'Audible', domain: 'audible.com', iconSlug: 'audible', brandColor: '#F7991C' },
    { name: 'New York Times', domain: 'nytimes.com', iconSlug: 'newyorktimes', brandColor: '#FFFFFF', aliases: ['nyt'] },
    { name: 'Amazon Prime', domain: 'amazon.com', brandColor: '#00A8E1' },
    { name: 'Apple One', domain: 'apple.com', brandColor: '#000000' },
    { name: 'Apple Arcade', domain: 'apple.com', brandColor: '#000000' },
    { name: 'Adobe Creative Cloud', domain: 'adobe.com', brandColor: '#FF0000', aliases: ['creative cloud'] },
    { name: 'Xbox Game Pass', domain: 'xbox.com', brandColor: '#107C10', aliases: ['game pass', 'xbox'] },
    { name: 'Nintendo Switch Online', domain: 'nintendo.com', brandColor: '#E60012' },
    { name: 'Uber One', domain: 'uber.com', brandColor: '#000000' },
    { name: 'Zoom', domain: 'zoom.us', brandColor: '#0B5CFF' },
    { name: 'Gemini', domain: 'gemini.google.com', brandColor: '#4285F4', aliases: ['google gemini'] },
    { name: 'Perplexity', domain: 'perplexity.ai', brandColor: '#20808D' },
    { name: 'Lovable', domain: 'lovable.dev', brandColor: '#FF5C5C' },
    { name: 'Windsurf', domain: 'windsurf.com', brandColor: '#0B100F' },
    { name: 'Warp', domain: 'warp.dev', brandColor: '#000000' },
    { name: 'Clerk', domain: 'clerk.com', brandColor: '#6C47FF' },
    { name: 'Duolingo', domain: 'duolingo.com', iconSlug: 'duolingo', brandColor: '#58CC02' },
]
