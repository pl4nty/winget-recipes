export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ajkdrag',
		repo: 'otterly',
	},
	urls: [
		'https://github.com/ajkdrag/otterly/releases/download/v{version}/otterly_{version}_x64-setup.exe',
	],
});
