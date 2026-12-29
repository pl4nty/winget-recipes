export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sLingli',
		repo: 'O-Lock',
	},
	urls: [
		'https://github.com/sLingli/O-Lock/releases/download/v{version}/O-Lock-Full.zip',
	],
});
