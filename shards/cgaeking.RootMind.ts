export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cgaeking',
		repo: 'rootmind',
	},
	urls: [
		'https://github.com/cgaeking/rootmind/releases/download/v{version}/RootMind-Setup-x64.exe',
	],
});
