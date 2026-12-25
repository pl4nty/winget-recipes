export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dreyssechris',
		repo: 'qwertz-bridge',
	},
	urls: [
		'https://github.com/dreyssechris/qwertz-bridge/releases/download/{github.rawTag}/QwertzBridge.exe',
	],
});
