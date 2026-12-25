export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZH-heng',
		repo: 'textlens',
	},
	urls: [
		'https://github.com/ZH-heng/textlens/releases/download/v{version}/TextLens_{version}_x64-setup.exe',
	],
});
