export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'donislawdev',
		repo: 'Naughty-Keyboard',
	},
	urls: [
		'https://github.com/donislawdev/Naughty-Keyboard/releases/download/v{version}/nkb-setup_{version}_windows_amd64.msi',
		'https://github.com/donislawdev/Naughty-Keyboard/releases/download/v{version}/nkb-gui_{version}_windows_amd64.zip',
	],
});
