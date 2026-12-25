export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jacken-Wu',
		repo: 'MSearcher',
	},
	urls: [
		'https://github.com/Jacken-Wu/MSearcher/releases/download/v{version}/MSearcher_setup_{version}_x64.exe',
	],
});
