export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fiw-kakurai',
		repo: 'pulsebar',
	},
	urls: [
		'https://github.com/fiw-kakurai/pulsebar/releases/download/v{version}/pulsebar-setup-{version}.exe',
	],
});
