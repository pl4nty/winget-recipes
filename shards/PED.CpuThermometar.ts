export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PierMobayed',
		repo: 'cpu-thermometar-windows',
	},
	urls: [
		'https://github.com/PierMobayed/cpu-thermometar-windows/releases/download/v{version}/cpu-thermometar-windows.zip',
	],
});
