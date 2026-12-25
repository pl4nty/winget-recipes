type Release = { version: string; download: string };

const feed = async (name: string) => {
	const url = `https://typora.io/releases/${name}.json`;
	const response = await fetch(url);
	if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
	return (await response.json()) as Release;
};

const compare = (a: string, b: string) => {
	const [x, y] = [a, b].map((v) => v.split('.').map(Number));
	for (let i = 0; i < Math.max(x!.length, y!.length); i++)
		if ((x![i] ?? 0) !== (y![i] ?? 0)) return (x![i] ?? 0) - (y![i] ?? 0);
	return 0;
};

export default defineShard({
	strategy: async () => {
		// Each architecture has its own feed, and arm64 can lag behind; the feeds link the update builds
		const releases = await Promise.all(['windows_32', 'windows_64', 'windows_arm'].map(feed));
		const version = releases
			.map((release) => release.version)
			.filter((v) => /^\d+(?:\.\d+)+$/.test(v))
			.sort(compare)
			.at(-1);
		if (!version) throw new Error('No stable Typora version found');

		return { version, data: { releases } };
	},
	urls: ({ data: { releases } }) =>
		releases.map((release) => release.download.replace('-update-', '-setup-')),
	releaseNotes: { releaseNotesUrl: 'https://typora.io/releases/stable' },
});
