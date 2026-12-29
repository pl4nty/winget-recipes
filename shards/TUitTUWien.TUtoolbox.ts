const base = 'https://swsupport.it.tuwien.ac.at/sw/tools/tutoolbox';

// The history on the page can lag behind the download, so the version comes from the latest installer.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(`${base}/TUToolBox.exe`);
		if (!versions.product) throw new Error('No product version in TUToolBox.exe');

		return { version: versions.product };
	},
	urls: ({ version }) => [`${base}/versions/TUToolBox_${version.replaceAll('.', '_')}.exe`],
	releaseNotes: { releaseNotesUrl: `${base}/` },
});
