export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sstraus',
		repo: 'tuicommander',
	},
	urls: [
		'https://github.com/sstraus/tuicommander/releases/download/v{version}/TUICommander_{version}_x64-setup.exe',
	],
});
