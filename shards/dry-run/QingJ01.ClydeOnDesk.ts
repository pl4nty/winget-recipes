export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QingJ01',
		repo: 'Clyde',
	},
	urls: [
		'https://github.com/QingJ01/Clyde/releases/download/v{version}/Clyde.on.Desk_{version}_x64-setup.exe',
		'https://github.com/QingJ01/Clyde/releases/download/v{version}/Clyde.on.Desk_{version}_x64_en-US.msi',
	],
});
