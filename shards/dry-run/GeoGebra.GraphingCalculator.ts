export default defineShard({
	strategy: 'redirect-match',
	version: '{version|-|.}',
	redirectMatch: {
		url: ['https://download.geogebra.org/package/windows-graphing'],
		regex: /ows-Installer-(\d+(?:-\d+)+)-/i,
	},
});
