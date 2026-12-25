export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gaphor',
		repo: 'gaphor',
	},
	urls: [
		'https://github.com/gaphor/gaphor/releases/download/{version}/gaphor-{version}-installer.exe',
	],
});
