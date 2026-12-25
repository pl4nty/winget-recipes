export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stardot',
		repo: 'beebem-windows',
	},
	version: {
		source: 'product',
	},
	urls: [
		'https://github.com/stardot/beebem-windows/releases/download/{github.rawTag}/BeebEm{version|.|}.exe',
	],
});
