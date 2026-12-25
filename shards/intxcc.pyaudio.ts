export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'intxcc',
		repo: 'pyaudio_portaudio',
		method: 'api-latest',
		assetRegex: /win-amd64-py3\.7\.msi$/i,
	},
});
