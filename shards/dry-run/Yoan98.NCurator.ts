export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yoan98',
		repo: 'Ncurator',
		tagRegex: /^windows-v/,
	},
	urls: [
		'https://github.com/Yoan98/Ncurator/releases/download/{github.rawTag}/NCurator-{version}-Windows-x64-CN.exe',
	],
});
