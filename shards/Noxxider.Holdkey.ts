export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Noxxider',
		repo: 'holdkey-releases',
	},
	urls: [
		'https://github.com/Noxxider/holdkey-releases/releases/download/{github.rawTag}/Holdkey.Dictation_{version}_x64-setup.exe',
	],
});
