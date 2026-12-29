export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://mydeskviewer.com/releases/').text();
		const [latest] = [
			...page.matchAll(/\/releases\/([\d.]+)\/MyDeskViewer-[\d.]+-Windows-(?:net(\d+)-)?x64\.exe/g),
		].sort(
			([, a, x], [, b, y]) =>
				b!.localeCompare(a!, 'en', { numeric: true }) || Number(y ?? 0) - Number(x ?? 0),
		);
		if (!latest) throw new Error('No setup on the releases page');

		return { version: latest[1]!, data: { links: [`https://mydeskviewer.com${latest[0]}`] } };
	},
	urls: ({ data: { links } }) => links,
	releaseNotes: {
		releaseNotesUrl: 'https://mydeskviewer.com/changes/',
	},
});
