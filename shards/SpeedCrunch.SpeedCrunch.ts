export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heldercorreia',
		repo: 'speedcrunch',
	},
	urls: [
		'https://github.com/heldercorreia/speedcrunch/releases/download/{github.rawTag}/SpeedCrunch-{version}-windows-x64.exe',
	],
});
