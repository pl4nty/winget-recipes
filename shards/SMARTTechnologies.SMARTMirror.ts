const url = 'https://downloads.smarttech.com/software/smartmirror/win/SMARTMirrorApp.exe';

// The installer's product version has a build suffix (2.49.1-50571) that winget-pkgs versions leave out.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version],
		} = Anthelion.match(
			versions.product,
			/^(\d+(?:\.\d+)+)-\d+$/,
			'No product version in the setup',
		);

		return { version };
	},
	urls: [url],
	state: { source: 'response-header', url, header: 'etag' },
	replace: true,
});
