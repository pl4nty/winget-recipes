export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tech-ware',
		repo: 'Lumen-Releases',
	},
	urls: [
		'https://github.com/Tech-ware/Lumen-Releases/releases/download/{version}/Lumen_v{version}_Setup.exe',
	],
});
