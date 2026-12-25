import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { resolve, text } from '../lib/fetch.ts';

// winget-pkgs keeps only the first two parts of the version (4.14 for 4.14.4).
export default defineShard(async () => {
	const {
		groups: [version],
	} = match(await text('https://www.wiz.cn/as/blogs/downloads-windows.html'), /最新版本：(\d+\.\d+)/);
	const url = await resolve('https://url.wiz.cn/u/windows', { method: 'HEAD' });
	return { version, urls: () => [url] };
});
