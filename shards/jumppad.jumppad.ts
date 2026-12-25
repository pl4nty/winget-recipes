export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jumppad-labs',
		repo: 'jumppad',
	},
	urls: [
		'https://github.com/jumppad-labs/jumppad/releases/download/{github.rawTag}/jumppad_{version}_windows_x86_64.zip',
	],
});
