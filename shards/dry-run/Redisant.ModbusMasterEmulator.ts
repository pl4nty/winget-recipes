export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'mme-release',
	},
	urls: [
		'https://github.com/chenjing1294/mme-release/releases/download/v{version}/MME-{version}-windows.zip',
	],
});
