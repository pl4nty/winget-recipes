export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ravachol',
		repo: 'kew',
	},
	urls: [
		'https://github.com/ravachol/kew/releases/download/v{version}/kew-{version}-windows-x64.exe',
	],
});
