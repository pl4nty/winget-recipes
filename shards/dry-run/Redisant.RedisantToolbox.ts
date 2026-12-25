export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'redisant-toolbox-release',
	},
	urls: [
		'https://github.com/chenjing1294/redisant-toolbox-release/releases/download/v{version}/RT-{version}-windows.zip',
	],
});
