import { defineShard } from 'anthelion';
import { link } from '../lib/fetch.ts';

// The product page links EasyReader_2026_07.exe; only the exe has the full version (2026.0.7.746).
export default defineShard(async () => {
	const url = await link('https://yourdolphin.com/EasyReader', /\/EasyReader_\d+_\d+\.exe/);
	return { version: { source: 'product' }, urls: () => [url] };
});
