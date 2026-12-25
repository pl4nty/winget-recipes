export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZacharyL2',
		repo: 'KeyEcho',
	},
	urls: [
		'https://github.com/ZacharyL2/KeyEcho/releases/download/v{version}/KeyEcho_{version}_x64-setup.exe',
		'https://github.com/ZacharyL2/KeyEcho/releases/download/v{version}/KeyEcho_{version}_arm64-setup.exe',
	],
});
