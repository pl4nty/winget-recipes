export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hlplanet',
		repo: 'rt-socd-tester',
	},
	urls: [
		'https://github.com/hlplanet/rt-socd-tester/releases/download/v{version}/RT-SOCD-Tester-{version}-win-x64.zip',
	],
});
