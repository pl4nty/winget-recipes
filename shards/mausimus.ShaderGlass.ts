export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mausimus',
		repo: 'ShaderGlass',
	},
	urls: [
		'https://github.com/mausimus/ShaderGlass/releases/download/v{version}/ShaderGlass-{version}-win-x64.zip',
	],
});
