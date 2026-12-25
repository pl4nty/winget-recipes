export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MetanoicArmor',
		repo: 'I2PChat-ng',
	},
	urls: [
		'https://github.com/MetanoicArmor/I2PChat-ng/releases/download/v{version}/I2PChat-windows-tui-x64-winget-v{version}.zip',
	],
});
