export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'selvoxel',
		repo: 'corestrap',
	},
	urls: [
		'https://github.com/selvoxel/corestrap/releases/download/v{version}/Bloxstrap-v{version}.exe',
	],
});
