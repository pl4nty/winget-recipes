export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jimicze',
		repo: 'fb-messenger-crossplatform',
	},
	urls: [
		'https://github.com/jimicze/fb-messenger-crossplatform/releases/download/v{version}/Messenger.X_{version}_x64-setup.exe',
		'https://github.com/jimicze/fb-messenger-crossplatform/releases/download/v{version}/Messenger.X_{version}_arm64-setup.exe',
	],
});
