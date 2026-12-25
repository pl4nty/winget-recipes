export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saga-soft',
		repo: 'novelWriter',
	},
	urls: [
		'https://github.com/saga-soft/novelWriter/releases/download/v{version}/novelwriter-{version}-amd64-setup.exe',
	],
});
