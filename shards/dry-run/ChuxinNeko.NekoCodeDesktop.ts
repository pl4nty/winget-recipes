export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChuxinNeko',
		repo: 'NekoCodeDesktop',
	},
	urls: [
		'https://github.com/ChuxinNeko/NekoCodeDesktop/releases/download/v{version}/NekoCode-Desktop-{version}-win-x64.exe',
	],
});
