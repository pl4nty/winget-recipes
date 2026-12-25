export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LingyiChen-AI',
		repo: 'JadeAI',
	},
	urls: [
		'https://github.com/LingyiChen-AI/JadeAI/releases/download/v{version}/JadeAI-{version}-win-x64-setup.exe',
	],
});
