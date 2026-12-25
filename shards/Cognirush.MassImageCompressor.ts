export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cognirush-Labs-LLP',
		repo: 'icompress-win',
	},
	versionRemove: 'V',
	urls: [
		'https://github.com/Cognirush-Labs-LLP/icompress-win/releases/download/{github.rawTag}/MassImageCompressorInstaller{github.rawTag|.|_}.exe',
	],
});
