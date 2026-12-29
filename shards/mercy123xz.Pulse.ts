export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mercy123xz',
		repo: 'Pulse',
	},
	urls: [
		'https://github.com/mercy123xz/Pulse/releases/download/v{version}/PulseSetup-{version}.exe',
	],
});
