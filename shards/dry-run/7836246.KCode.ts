export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '7836246',
		repo: 'kcode',
	},
	urls: [
		'https://github.com/7836246/kcode/releases/download/v{version}/KCode-{version}-win-x64.exe',
	],
});
