export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MudabbirulSaad',
		repo: 'NetPulse',
	},
	urls: [
		'https://github.com/MudabbirulSaad/NetPulse/releases/download/v{version}/NetPulseSetup.msi',
	],
});
