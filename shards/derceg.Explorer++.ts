export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'derceg',
		repo: 'explorerplusplus',
		tagRegex: /^ersion-/,
	},
	urls: [
		'https://github.com/derceg/explorerplusplus/releases/download/{github.rawTag}/explorerpp_x86.zip',
		'https://github.com/derceg/explorerplusplus/releases/download/{github.rawTag}/explorerpp_x64.zip',
	],
});
