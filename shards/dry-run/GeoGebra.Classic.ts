export default defineShard({
	strategy: 'redirect-match',
	version: '{version|-|.}',
	redirectMatch: {
		url: ['https://download.geogebra.org/package/win-autoupdate'],
		regex:
			/\/installers\/(?<path>[\d.]+\/GeoGebra-Windows-Installer-(?<version>\d+-\d+-\d+)-\d+)\.exe/i,
	},
	urls: [
		'https://download.geogebra.org/installers/{captures.path}.exe',
		'https://download.geogebra.org/installers/{captures.path}.msi',
	],
});
