export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xerxes-2',
		repo: 'clewdr',
	},
	urls: [
		'https://github.com/Xerxes-2/clewdr/releases/download/v{version}/clewdr-windows-x86_64.zip',
	],
});
