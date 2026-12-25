export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'bumptop',
		repo: 'BumpTop',
	},
	urls: [
		'https://github.com/bumptop/BumpTop/releases/download/{github.rawTag}/BumpTopWindows-v{github.version}.exe',
	],
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
