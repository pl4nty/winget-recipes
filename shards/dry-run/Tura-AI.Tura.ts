export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tura-AI',
		repo: 'tura',
	},
	urls: [
		'https://github.com/Tura-AI/tura/releases/download/v{version}/tura-v{version}-windows-x64.zip',
	],
});
