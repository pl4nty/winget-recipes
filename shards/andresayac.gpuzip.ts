export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andresayac',
		repo: 'gpuzip',
	},
	urls: [
		'https://github.com/andresayac/gpuzip/releases/download/v{version}/gpuzip-{version}-windows-x64.zip',
	],
});
