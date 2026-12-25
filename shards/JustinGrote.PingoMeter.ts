export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JustinGrote',
		repo: 'PingoMeter',
	},
	urls: [
		'https://github.com/JustinGrote/PingoMeter/releases/download/{github.rawTag}/PingoMeter-{version}-arm64.msi',
		'https://github.com/JustinGrote/PingoMeter/releases/download/{github.rawTag}/PingoMeter-{version}-x86.msi',
	],
});
