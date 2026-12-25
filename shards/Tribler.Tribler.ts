export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tribler',
		repo: 'tribler',
	},
	urls: [
		'https://github.com/Tribler/tribler/releases/download/v{version}/Tribler_{version}_x64.exe',
	],
});
