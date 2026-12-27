import { text } from '../../scripts/shards-lib/fetch';

// winget-pkgs keeps only the first two parts of the version (4.14 for 4.14.4).
export default defineShard({
	strategy: async () => {
		const {
			groups: [version],
		} = Anthelion.match(
			await text('https://www.wiz.cn/as/blogs/downloads-windows.html'),
			/最新版本：(\d+\.\d+)/,
		);
		const url = (await fetch('https://url.wiz.cn/u/windows', { method: 'HEAD' })).url;
		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
