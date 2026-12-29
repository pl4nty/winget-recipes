// The product page lags behind the build, so the version comes from the current download. The package
// uses the first three parts of its product version (1.2.1343.182).
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(
			'https://dl5.oo-software.com/files/oolanytix/OOLanytix.exe',
		);
		const {
			groups: [version],
		} = Anthelion.match(
			versions.product,
			/^(\d+\.\d+\.\d+)/,
			'No product version in OOLanytix.exe',
		);

		return { version };
	},
	urls: ['deu', 'eng'].map(
		(language) =>
			`https://package.oo-software.com/winget/lanytix/{version}/oolanytix_{version}_${language}_x64.exe`,
	),
	releaseNotes: { releaseNotesUrl: 'https://www.oo-software.com/en/oolanytix/changelog' },
});
