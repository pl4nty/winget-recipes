export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Milomilo777',
		repo: 'whisper-transcriber-suite',
	},
	urls: [
		'https://github.com/Milomilo777/whisper-transcriber-suite/releases/download/v{version}/WhisperTranscriberSuite-Installer-Windows-v{version}.exe',
	],
});
