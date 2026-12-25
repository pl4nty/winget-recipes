export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iSnackyCracky',
		repo: 'KeePassRDP',
	},
	urls: [
		'https://github.com/iSnackyCracky/KeePassRDP/releases/download/{github.rawTag}/KeePassRDP_{github.rawTag}.msi',
	],
});
