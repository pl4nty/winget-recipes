import { newestFolder, sideloadAppx } from '../scripts/shards-lib/KDE';

export default defineShard({
	strategy: async () => {
		const branch = await newestFolder(
			'https://cdn.kde.org/ci-builds/network/ruqola/',
			/^\d+\.\d+$/,
		);
		return sideloadAppx('network/ruqola', branch, /RUQOLA_VERSION "(\d+)\.(\d+)\.(\d+)"/);
	},
	urls: ({ data: { url } }) => [url],
});
