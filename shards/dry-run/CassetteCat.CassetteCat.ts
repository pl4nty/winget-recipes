export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'samyyy2311',
		repo: 'CassetteCat-Desktop',
	},
	urls: [
		'https://github.com/samyyy2311/CassetteCat-Desktop/releases/download/v{version}/CassetteCat-v{version}-windows-x64-setup.exe',
	],
});
