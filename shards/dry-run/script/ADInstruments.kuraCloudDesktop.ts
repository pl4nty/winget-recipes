import { defineShard } from 'anthelion';

export default defineShard(async () => {
	const { version, filename }: { version: string; filename: string } = await fetch(
		'https://updates.adinstruments.com/kcd-win.json',
	).then((response) => response.json());
	// The installer file name has a space and only a shortened version, so take it from the feed
	if (!version || !/^kcd\/live\/[^/]+\.msi$/i.test(filename)) throw new Error('Unexpected kuraCloud Desktop feed');

	return { version, urls: () => [`https://updates.adinstruments.com/${encodeURI(filename)}`] };
});
