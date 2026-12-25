export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nomo-md',
		repo: 'nomo',
	},
	urls: [
		'https://github.com/nomo-md/nomo/releases/download/v{version}/Nomo_{version}_x64-setup.exe',
	],
});
