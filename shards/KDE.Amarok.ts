import { newestFolder } from '../scripts/shards-lib/KDE';

export default defineShard({
	strategy: async () => ({
		version: await newestFolder('https://download.kde.org/stable/amarok/', /^\d+(?:\.\d+)+$/),
	}),
	urls: ['https://download.kde.org/stable/amarok/{version}/win32/amarok-x86-setup-{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://amarok.kde.org/' },
});
