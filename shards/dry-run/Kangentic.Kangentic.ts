export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kangentic',
		repo: 'kangentic',
	},
	urls: [
		'https://github.com/Kangentic/kangentic/releases/download/v{version}/Kangentic-Setup-{version}.exe',
	],
});
