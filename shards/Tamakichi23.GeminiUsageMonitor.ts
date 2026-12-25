export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tamakichi23',
		repo: 'Gemini-Usage-Monitor',
	},
	urls: [
		'https://github.com/tamakichi23/Gemini-Usage-Monitor/releases/download/{github.rawTag}/GeminiUsageMonitor-{version}.msi',
	],
});
