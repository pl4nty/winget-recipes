export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zn0wii',
		repo: 'satelite-proxy',
	},
	urls: [
		'https://github.com/zn0wii/satelite-proxy/releases/download/v{version}/Satelite_{version}_x64-setup.exe',
	],
});
