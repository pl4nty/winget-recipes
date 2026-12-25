export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'transcriptor-ia',
	},
	urls: [
		'https://github.com/Octonove/transcriptor-ia/releases/download/v{version}/TranscriptorIA-Setup.exe',
	],
});
