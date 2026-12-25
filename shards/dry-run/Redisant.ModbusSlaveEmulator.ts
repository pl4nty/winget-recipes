export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'mse-release',
	},
	urls: [
		'https://github.com/chenjing1294/mse-release/releases/download/v{version}/MSE-{version}-windows.zip',
	],
});
