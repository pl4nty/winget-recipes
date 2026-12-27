export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RubyMetric',
		repo: 'chsrc',
	},
	urls: [
		'https://github.com/RubyMetric/chsrc/releases/download/{github.rawTag}/chsrc-x86-windows.exe',
		'https://github.com/RubyMetric/chsrc/releases/download/{github.rawTag}/chsrc-x64-windows.exe',
		'https://github.com/RubyMetric/chsrc/releases/download/{github.rawTag}/chsrc-arm64-windows.exe',
	],
});
