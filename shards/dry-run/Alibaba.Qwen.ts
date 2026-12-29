export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.qwen.ai/windows/x64/latest.yml',
	},
});
