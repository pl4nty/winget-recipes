export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mightymorgs',
		repo: 'remote-fs-browser',
	},
	urls: [
		'https://github.com/mightymorgs/remote-fs-browser/releases/download/{github.rawTag}/remotefs-{version}-windows-x64.zip',
	],
});
