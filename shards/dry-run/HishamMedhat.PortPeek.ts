export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HishamM1',
		repo: 'portpeek',
	},
	urls: [
		'https://github.com/HishamM1/portpeek/releases/download/v{version}/PortPeek_{version}_x64-setup.exe',
	],
});
