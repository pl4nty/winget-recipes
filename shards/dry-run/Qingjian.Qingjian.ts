export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingjian-team',
		repo: 'qingjian',
		tagRegex: /^windows-v/,
	},
	urls: [
		'https://github.com/qingjian-team/qingjian/releases/download/{github.rawTag}/qingjian-{version}-windows-x86_64-setup.exe',
	],
});
