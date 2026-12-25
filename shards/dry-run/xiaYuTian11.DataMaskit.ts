export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiaYuTian11',
		repo: 'maskit',
	},
	urls: [
		'https://github.com/xiaYuTian11/maskit/releases/download/v{version}/Maskit_{version}_x64-setup.exe',
	],
});
