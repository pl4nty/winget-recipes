export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheZoraiz',
		repo: 'ascii-image-converter',
	},
	urls: [
		'https://github.com/TheZoraiz/ascii-image-converter/releases/download/{github.rawTag}/ascii-image-converter_Windows_amd64_64bit.zip',
	],
});
