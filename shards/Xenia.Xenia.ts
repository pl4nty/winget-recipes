export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenia-project',
		repo: 'release-builds-windows',
		tagRegex: /-master$/,
	},
	urls: [
		'https://github.com/xenia-project/release-builds-windows/releases/download/{github.rawTag}/xenia_master.zip',
	],
});
