import { text } from '../../scripts/shards-lib/fetch';

export default defineShard({
	strategy: async () => {
		const {
			groups: [version],
		} = Anthelion.match(
			await text('https://app.dedoose.com/_assets/xml/ClientVersions.xml'),
			/<windows>([^<]+)<\/windows>/,
		);
		return { version };
	},
	urls: ['https://downloads.dedoose.com/dedoose-app-releases/Dedoose-Installer.exe'],
});
