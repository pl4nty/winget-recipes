import { text } from '../../scripts/shards-lib/fetch';

export default defineShard({
	strategy: async () => {
		const prefix = 'https://get.wiz.cn/x/';
		const yaml = await text(`${prefix}latest.yml`);
		const {
			groups: [version],
		} = Anthelion.match(yaml, /^version:\s*(\S+)/m);
		const {
			groups: [file],
		} = Anthelion.match(yaml, /-\s*url:\s*(\S+)/);
		return { version, data: { file, prefix } };
	},
	urls: ({ data: { file, prefix } }) => [new URL(file, prefix).href],
});
