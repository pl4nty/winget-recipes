export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hiro5791',
		repo: 'FileMerge',
	},
	urls: [
		'https://github.com/hiro5791/FileMerge/releases/download/{github.rawTag}/FileMerge-{version}-setup-x64.exe',
	],
});
