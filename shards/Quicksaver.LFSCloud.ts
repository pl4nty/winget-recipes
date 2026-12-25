export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Quicksaver',
		repo: 'lfs-cloud',
	},
	urls: [
		'https://github.com/Quicksaver/lfs-cloud/releases/download/{github.rawTag}/lfscloud-{github.rawTag}-windows-x86_64.zip',
	],
});
