export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iXab3r',
		repo: 'MicSwitch',
	},
	urls: [
		'https://github.com/iXab3r/MicSwitch/releases/download/{github.rawTag}/MicSwitchSetup.{version}.exe',
	],
});
