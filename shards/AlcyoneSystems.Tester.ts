export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alcyone-systems',
		repo: 'tester-releases',
	},
	urls: [
		'https://github.com/alcyone-systems/tester-releases/releases/download/{github.rawTag}/Tester-{version}-windows-x64.exe',
	],
});
