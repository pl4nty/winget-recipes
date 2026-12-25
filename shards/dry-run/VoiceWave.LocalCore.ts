export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rithwik1510',
		repo: 'VoiceWave-Open-Source-WhisperFlow-Alternative',
	},
	urls: [
		'https://github.com/rithwik1510/VoiceWave-Open-Source-WhisperFlow-Alternative/releases/download/v{version}/VoiceWave.Local.Core_{version}_x64-setup.exe',
	],
});
