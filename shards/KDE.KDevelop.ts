import { newestFolder } from '../scripts/shards-lib/KDE';

export default defineShard({
	strategy: async () => ({
		version: await newestFolder('https://download.kde.org/stable/kdevelop/', /^\d+(?:\.\d+)+$/),
	}),
	urls: [
		'https://download.kde.org/stable/kdevelop/{version}/bin/windows/kdevelop-{version}-x64-setup.exe',
	],
});
