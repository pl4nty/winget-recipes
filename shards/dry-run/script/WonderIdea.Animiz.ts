import { defineShard } from 'anthelion';

type Update = { CurrentVersionNumber?: string; FileURL: string };

export default defineShard(async () => {
	const [x86, x64] = await Promise.all(
		['32', '64'].map((digit) =>
			fetch(`https://animiz.com/update/animiz-update-info.php?version=1.0.0&os=Windows+10&digit=${digit}`).then((response) => response.json() as Promise<Update>),
		),
	);
	if (!x64!.CurrentVersionNumber) throw new Error('No version in the update response');
	if (x86!.CurrentVersionNumber !== x64!.CurrentVersionNumber) throw new Error('Inconsistent versions detected');
	const path = (url: string) => {
		const parsed = new URL(url);
		parsed.protocol = 'https:';
		parsed.search = '';
		return parsed.href;
	};
	return { version: x64!.CurrentVersionNumber, urls: () => [path(x86!.FileURL), path(x64!.FileURL)] };
});
