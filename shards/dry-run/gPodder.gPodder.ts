export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gpodder',
		repo: 'gpodder',
	},
	urls: [
		'https://github.com/gpodder/gpodder/releases/download/{version}/windows-gpodder-{version}-installer.exe',
	],
});
