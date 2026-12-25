export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Latias94',
		repo: 'merman',
	},
	urls: [
		'https://github.com/Latias94/merman/releases/download/{github.rawTag}/merman-cli-x86_64-pc-windows-msvc.zip',
	],
});
