export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gokcehan',
		repo: 'lf',
	},
	urls: [
		'https://github.com/gokcehan/lf/releases/download/{github.rawTag}/lf-windows-386.zip',
		'https://github.com/gokcehan/lf/releases/download/{github.rawTag}/lf-windows-amd64.zip',
	],
});
