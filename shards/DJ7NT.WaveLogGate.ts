export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wavelog',
		repo: 'WaveLogGate',
	},
	urls: [
		'https://github.com/wavelog/WaveLogGate/releases/download/{github.rawTag}/WavelogGate-windows-amd64-x64.exe',
		'https://github.com/wavelog/WaveLogGate/releases/download/{github.rawTag}/WavelogGate-windows-arm64.exe',
		'https://github.com/wavelog/WaveLogGate/releases/download/{github.rawTag}/WavelogGate-windows-i386-x86.exe',
	],
});
