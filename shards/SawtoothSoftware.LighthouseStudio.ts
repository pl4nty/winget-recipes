export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sawtoothsoftware.com/resources/software-downloads',
		regex: /LighthouseStudio_(\d+(?:_\d+)+)_Setup\.exe/i,
	},
	urls: [
		'https://d2rpjb6zne1wug.cloudfront.net/software-installers/Lighthouse-Studio/LighthouseStudio_{version}_Setup.exe',
	],
	version: '{version|_|.}',
});
