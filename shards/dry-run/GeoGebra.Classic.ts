export default defineShard({
	strategy: 'redirect-match',
	version: '{version|-|.}',
	redirectMatch: {
		url: ['https://download.geogebra.org/package/win-autoupdate'],
		regex: /-(\d+-\d+-\d+)-\d/i,
	},
	urls: [
		'https://download.geogebra.org/installers/6.0/GeoGebra-Windows-Installer-{version|.|-}-0.exe',
		'https://download.geogebra.org/installers/6.0/GeoGebra-Windows-Installer-{version|.|-}-0.msi',
	],
});
