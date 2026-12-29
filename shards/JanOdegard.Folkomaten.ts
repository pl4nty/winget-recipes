export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janode',
		repo: 'folkomaten-windows',
	},
	urls: [
		'https://github.com/janode/folkomaten-windows/releases/download/v{version}/Folkomaten-win-x64.exe',
	],
});
