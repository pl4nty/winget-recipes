export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bcssov',
		repo: 'IronyModManager',
	},
	urls: [
		'https://github.com/bcssov/IronyModManager/releases/download/v{version}/win-x64-setup.zip',
	],
});
