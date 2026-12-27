import { link } from '../../scripts/shards-lib/fetch';

export default defineShard({
	strategy: async () => {
		const url = await link('https://www.sysinfotools.com/mbox-exporter.php', /\.exe/);
		return { version: { source: 'product' }, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
