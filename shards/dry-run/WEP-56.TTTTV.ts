export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WEP-56',
		repo: 'TTTTV',
	},
	urls: [
		'https://github.com/WEP-56/TTTTV/releases/download/v{version}/TTTTV_{version}_x64-setup.exe',
	],
});
