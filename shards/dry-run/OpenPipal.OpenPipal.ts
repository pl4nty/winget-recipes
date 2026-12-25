export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yuanlang12',
		repo: 'OpenPipal',
	},
	urls: [
		'https://github.com/yuanlang12/OpenPipal/releases/download/v{version}/openpipal-{version}-x64-setup.exe',
		'https://github.com/yuanlang12/OpenPipal/releases/download/v{version}/openpipal-{version}-arm64-setup.exe',
	],
});
