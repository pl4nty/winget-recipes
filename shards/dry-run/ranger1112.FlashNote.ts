export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ranger1112',
		repo: 'flashnote',
	},
	urls: [
		'https://github.com/ranger1112/flashnote/releases/download/v{version}/FlashNote_{version}_x64-setup.exe',
	],
});
