export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luckjiawei',
		repo: 'frpc-desktop',
	},
	urls: [
		'https://github.com/luckjiawei/frpc-desktop/releases/download/v{version}/Frpc-Desktop_{version}_x64-setup.exe',
	],
});
