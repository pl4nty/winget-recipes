export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'offcutworks',
		repo: 'mirrorhold',
	},
	urls: [
		'https://github.com/offcutworks/mirrorhold/releases/download/{version}/MirrorHold-{version}-setup.exe',
	],
});
