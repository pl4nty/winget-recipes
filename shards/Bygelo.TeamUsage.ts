import { matchPageScripts } from '../scripts/shards-lib/pageScripts';

export default defineShard({
	strategy: async () => {
		const [, version] = await matchPageScripts(
			'https://teamusage.com/downloads',
			/\/TeamUsage_(\d+(?:\.\d+)+)_x64-setup\.exe/,
		);
		return { version: version! };
	},
	urls: ['https://teamusage.com/download/{version}/teamusage-{version}-x86_64-pc-windows-msvc.zip'],
});
