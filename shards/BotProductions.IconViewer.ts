const page = 'https://www.botproductions.com/iconview/download.html';

// The page only names the release (3.02). Upstream versions add the build from the installer's file version (3.02.147.0 is 3.2.147).
export default defineShard({
	strategy: async () => {
		const html = await fetch(page).then((response) => response.text());
		const {
			groups: [release],
		} = Anthelion.match(
			html,
			/href="download\/IconViewer(\d+(?:\.\d+)+)-Setup-x64\.exe"/,
			'No IconViewer x64 installer found',
		);
		const urls = ['x64', 'x86'].map(
			(architecture) =>
				new URL(`download/IconViewer${release}-Setup-${architecture}.exe`, page).href,
		);
		const { versions } = await Anthelion.komac.analyzeInstaller(urls[0]!);
		if (!versions.file) throw new Error('No file version in the IconViewer installer');

		return { version: versions.file.split('.').slice(0, 3).map(Number).join('.'), data: { urls } };
	},
	urls: ({ data: { urls } }) => urls,
});
