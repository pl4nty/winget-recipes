export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opentrack',
		repo: 'opentrack',
		tagRegex: /^opentrack-/,
	},
	urls: [
		'https://github.com/opentrack/opentrack/releases/download/{github.rawTag}/opentrack-{version}-win32-setup.exe',
	],
});
