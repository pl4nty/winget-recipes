export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'conda-forge',
		repo: 'miniforge',
	},
	urls: [
		'https://github.com/conda-forge/miniforge/releases/download/{version}/Miniforge3-{version}-Windows-x86_64.exe',
	],
});
