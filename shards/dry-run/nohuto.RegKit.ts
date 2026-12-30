export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nohuto',
		repo: 'regkit',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/nohuto/regkit/releases/download/{github.rawTag}/RegKit-Setup-{version}-x64.exe',
		'https://github.com/nohuto/regkit/releases/download/{github.rawTag}/RegKit-Setup-{version}-x86.exe',
	],
});
