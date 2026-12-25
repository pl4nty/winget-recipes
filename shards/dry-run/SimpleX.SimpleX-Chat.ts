export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simplex-chat',
		repo: 'simplex-chat',
	},
	urls: [
		'https://github.com/simplex-chat/simplex-chat/releases/download/v{version}/simplex-desktop-windows-x86_64.msi',
	],
});
