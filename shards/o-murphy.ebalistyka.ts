export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'o-murphy',
			repo: 'ebalistyka',
		});
		const installer = {
			url: `https://github.com/o-murphy/ebalistyka/releases/download/${rawTag}/ebalistyka_windows_x86_64.zip`,
			nestedInstallerMatches: ['ebalistyka.exe'],
		};
		// Upstream versions add the Flutter build number: 0.1.22+214 is 0.1.22.214.
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		if (!versions.file) throw new Error('No file version in ebalistyka.exe');

		return { version: versions.file.replace('+', '.'), data: { installer } };
	},
	urls: ({ data: { installer } }) => [installer],
});
