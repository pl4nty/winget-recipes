export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yoan98',
		repo: 'CubeBun',
		tagRegex: /^windows-v/,
	},
	urls: [
		'https://github.com/Yoan98/CubeBun/releases/download/{github.rawTag}/NCurator-{version}-Windows-x64-CN.exe',
	],
});
