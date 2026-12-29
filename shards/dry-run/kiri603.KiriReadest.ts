export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kiri603',
		repo: 'KiriReadest',
	},
	urls: [
		'https://github.com/kiri603/KiriReadest/releases/download/v{version}/KiriReadest_{version}_x64-setup.exe',
	],
});
