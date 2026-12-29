// The 7.x link names no version, and the changelog is ahead of the Free installer, so read the installer.
const installer = {
	url: 'https://www.artweaver.de/direct/ArtweaverPlus7x.exe',
	overrides: { Architecture: 'x64' as const },
};

export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		if (!versions.product) throw new Error('No product version in the Artweaver installer');

		return { version: versions.product };
	},
	urls: [installer],
	replace: true,
	releaseNotes: { releaseNotesUrl: 'https://www.artweaver.de/en/changelog' },
});
