export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AymenYesli',
		repo: 'VimuScopeX',
	},
	urls: [
		'https://github.com/AymenYesli/VimuScopeX/releases/download/v{version}/VimuScopeX-{version}-setup.exe',
	],
});
