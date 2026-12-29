// The site links only the per-user "latest" setup. The machine-wide Store setup used in winget-pkgs has the
// same version in its file name.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(
			'https://remotedeckapp.com/download/RemoteDeck-Setup-latest.exe',
		);
		if (!versions.product) throw new Error('No product version in the latest RemoteDeck setup');

		return { version: versions.product };
	},
	urls: [
		{
			url: 'https://remotedeckapp.com/download/RemoteDeck-Setup-Store-V{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: { releaseNotesUrl: 'https://remotedeckapp.com/about.html' },
});
