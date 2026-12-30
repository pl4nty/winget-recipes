import { matchPageScripts } from '../scripts/shards-lib/pageScripts';

export default defineShard({
	strategy: async () => {
		const [, version] = await matchPageScripts(
			'https://savekiranashop.com/download',
			/production:\{version:"(\d+(?:\.\d+)+)"/,
		);
		return { version: version! };
	},
	urls: ['https://desktop-downloads.savekiranashop.com/e-Kirana-{version}-win-x64.exe'],
});
