import { text } from '../../scripts/shards-lib/fetch';

export default defineShard({
	strategy: async () => {
		const prefix = 'https://cos5.cloud.tencent.com/cosbrowser/';
		const yaml = await text(`${prefix}latest.yml`);
		const {
			groups: [version],
		} = Anthelion.match(yaml, /^version:\s*['"]?([^'"\s]+)/m);
		const {
			groups: [file],
		} = Anthelion.match(yaml, /-\s*url:\s*['"]?([^'"\s]+)/);
		return { version, data: { file, prefix } };
	},
	urls: ({ data: { file, prefix } }) => [
		new URL(file, prefix).href.replace('dldir1.qq.com', 'dldir1v6.qq.com'),
	],
});
