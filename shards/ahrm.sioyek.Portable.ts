export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahrm',
		repo: 'sioyek',
	},
	urls: [
		'https://github.com/ahrm/sioyek/releases/download/{github.rawTag}/sioyek-release-windows-portable.zip',
	],
});
