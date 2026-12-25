export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ja-ortiz-uniandes',
		repo: 'git-crypt-windows-builds',
	},
	urls: [
		'https://github.com/ja-ortiz-uniandes/git-crypt-windows-builds/releases/download/{github.rawTag}/git-crypt-{version}-x86_64.exe',
	],
});
