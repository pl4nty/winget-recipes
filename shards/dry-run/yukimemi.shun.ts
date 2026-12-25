export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yukimemi',
		repo: 'shun',
	},
	urls: [
		'https://github.com/yukimemi/shun/releases/download/v{version}/shun_{version}_x64-setup.exe',
	],
});
