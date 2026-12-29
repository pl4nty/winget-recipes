function i2pChat(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'MetanoicArmor',
			repo: 'I2PChat-ng',
		},
		urls: [
			`https://github.com/MetanoicArmor/I2PChat-ng/releases/download/v{version}/I2PChat-windows-${file}x64-winget-v{version}.zip`,
		],
	});
}

export default {
	'MetanoicArmor.I2PChat': i2pChat(''),
	'MetanoicArmor.I2PChat.TUI': i2pChat('tui-'),
};
