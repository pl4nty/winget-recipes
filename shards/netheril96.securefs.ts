export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netheril96',
		repo: 'securefs',
	},
	urls: [
		'https://github.com/netheril96/securefs/releases/download/v{version}/securefs-windows-amd64-release.zip',
	],
});
