export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Victor-Quqi',
		repo: 'Axiopera',
	},
	urls: [
		'https://github.com/Victor-Quqi/Axiopera/releases/download/v{version}/axiopera-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
