export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'juejijianghuaa',
		repo: 'CoDock-Release',
	},
	urls: [
		'https://github.com/juejijianghuaa/CoDock-Release/releases/download/v{version}/CoDock-Setup-{version}-x64.exe',
	],
});
