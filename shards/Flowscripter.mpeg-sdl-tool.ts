export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowscripter',
		repo: 'mpeg-sdl-tool',
	},
	urls: [
		'https://github.com/flowscripter/mpeg-sdl-tool/releases/download/{github.rawTag}/mpeg-sdl-tool_Windows_x86_64.zip',
	],
});
