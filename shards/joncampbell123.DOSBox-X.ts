export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joncampbell123',
		repo: 'dosbox-x',
		tagRegex: /^dosbox-x-v(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/joncampbell123/dosbox-x/releases/download/{github.rawTag}/dosbox-x-windows-{version}-setup.exe',
		'https://github.com/joncampbell123/dosbox-x/releases/download/{github.rawTag}/dosbox-x-windows-{version}-setup.exe',
	],
});
