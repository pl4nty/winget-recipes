export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pjpv',
		repo: 'zcode-switch',
	},
	urls: [
		'https://github.com/pjpv/zcode-switch/releases/download/v{version}/zcode-switch_{version}_x64-setup.exe',
	],
});
