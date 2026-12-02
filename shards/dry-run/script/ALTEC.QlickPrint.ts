import { defineShard } from 'anthelion';

export default defineShard(async () => {
	// The download URL changes with each upload (timestamped folder); the version is only in the installer
	const { downloads } = (await fetch(
		'https://altec.nl/wp-json/ecs-altec/download?category=139&selected[facet_146]=term_148&selected[facet_182]=term_184',
	).then((r) => r.json())) as { downloads: { url: string }[] };
	const url = downloads.find((d) => /\/QlickPrint[^/]*\.exe$/i.test(d.url))?.url;
	if (!url) throw new Error('QlickPrint installer not found');

	return { version: { source: 'product' }, urls: () => [url] };
});
