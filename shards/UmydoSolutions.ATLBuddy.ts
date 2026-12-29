export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://atlbuddy.in/',
		regex: /atl-buddy-(?<version>\d+(?:\.\d+)+)-windows-x64-setup-(?<build>[0-9a-f]+)\.exe/i,
	},
	urls: [
		'https://downloads.atlbuddy.in/atl-buddy-{version}-windows-x64-setup-{captures.build}.exe',
	],
});
