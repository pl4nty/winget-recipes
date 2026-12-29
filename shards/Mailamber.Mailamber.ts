export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'antonio86itna',
		repo: 'mailamber-releases',
	},
	urls: [
		'https://github.com/antonio86itna/mailamber-releases/releases/download/v{version}/Mailamber-Setup-{version}-x64.exe',
	],
});
