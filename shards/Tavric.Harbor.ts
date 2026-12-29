export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tavricccc',
		repo: 'harbor',
	},
	urls: [
		'https://github.com/tavricccc/harbor/releases/download/v{version}/Harbor-Setup-{version}-x64.exe',
	],
});
