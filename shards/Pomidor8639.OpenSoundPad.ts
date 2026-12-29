export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pomidor8639',
		repo: 'OpenSoundPad',
	},
	urls: [
		'https://github.com/Pomidor8639/OpenSoundPad/releases/download/v{version}/OpenSoundPad.exe',
	],
});
