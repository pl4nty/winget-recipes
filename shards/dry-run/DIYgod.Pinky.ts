export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DIYgod',
		repo: 'pinky',
	},
	urls: [
		'https://github.com/DIYgod/pinky/releases/download/v{version}/pinky-setup-{version}-amd64.exe',
	],
});
