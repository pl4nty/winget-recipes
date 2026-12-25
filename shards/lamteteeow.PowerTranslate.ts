export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lamteteeow',
		repo: 'PowerTranslate',
	},
	urls: [
		'https://github.com/lamteteeow/PowerTranslate/releases/download/{github.rawTag}/PowerTranslateExtension_{version}_x64.msix',
	],
});
