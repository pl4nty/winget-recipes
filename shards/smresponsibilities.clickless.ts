export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smresponsibilities',
		repo: 'clickless',
	},
	urls: [
		'https://github.com/smresponsibilities/clickless/releases/download/v{version}/Clickless-windows-x64.zip',
	],
});
