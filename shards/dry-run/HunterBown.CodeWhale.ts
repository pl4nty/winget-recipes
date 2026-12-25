export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codewhale-hq',
		repo: 'Codewhale',
	},
	urls: [
		'https://github.com/codewhale-hq/Codewhale/releases/download/v{version}/codewhale-tui-windows-x64.exe',
	],
});
