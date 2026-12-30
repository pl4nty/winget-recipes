// One release holds every version, so take the newest installer in it.
const pattern = /^AVE-(\d+(?:\.\d+)+)-Setup-x64\.msi$/i;

export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getReleaseByTag({
			owner: 'avarwand',
			repo: 'AVE',
			tag: 'wgave',
		});
		const versions = release.assets.flatMap(({ name }) => pattern.exec(name)?.[1] ?? []);
		return { version: versions.sort(Anthelion.compareVersions).at(-1)! };
	},
	urls: ['https://github.com/avarwand/AVE/releases/download/wgave/AVE-{version}-Setup-x64.msi'],
	releaseNotes: { releaseNotesUrl: 'https://github.com/avarwand/AVE/releases/latest' },
});
