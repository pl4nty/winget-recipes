export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alanbulan',
		repo: 'TuneFree',
	},
	urls: [
		'https://github.com/alanbulan/TuneFree/releases/download/v{version}/TuneFree_{version}_x64-setup.exe',
	],
});
