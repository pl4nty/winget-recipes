export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JoyHak',
		repo: 'QuickSwitch',
	},
	urls: [
		'https://github.com/JoyHak/QuickSwitch/releases/download/{github.rawTag}/QuickSwitch-{github.rawTag}-x32.zip',
		'https://github.com/JoyHak/QuickSwitch/releases/download/{github.rawTag}/QuickSwitch-{github.rawTag}-x64.zip',
	],
});
