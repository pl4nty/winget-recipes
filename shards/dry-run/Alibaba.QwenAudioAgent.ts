export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QwenAudio',
		repo: 'qwen-audio-agent',
	},
	urls: [
		'https://github.com/QwenAudio/qwen-audio-agent/releases/download/v{version}/qwen-audio-agent-{version}-win-x64.exe',
	],
});
