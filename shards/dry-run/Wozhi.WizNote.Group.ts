import { text } from '../../scripts/shards-lib/fetch';

export default {
	// winget-pkgs keeps only the first two parts of the version (4.14 for 4.14.4).
	'Wozhi.WizNote': defineShard({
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
	}),
	'Wozhi.WizNote.X': defineShard({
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
	}),
};
