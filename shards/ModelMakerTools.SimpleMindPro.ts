export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://simplemind.eu/download/trial-edition/',
		regex:
			/SimpleMindPro(?<version>(?<major>\d)(?<minor>\d+)(?<patch>\d))b(?<build>\d+)TrialSetup\.exe/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}',
	urls: [
		'https://modelmakertools.com/simplemind/SM2Win_x9D8KSPXxPSdP2xws2V/SimpleMindPro{version}b{captures.build}Setup.exe',
	],
});
