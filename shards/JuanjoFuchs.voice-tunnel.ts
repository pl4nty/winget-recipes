export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanjoFuchs',
		repo: 'voice-tunnel',
	},
	urls: [
		'https://github.com/JuanjoFuchs/voice-tunnel/releases/download/{github.rawTag}/voice-tunnel-{version}-windows-x64.zip',
	],
});
