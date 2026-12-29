function quickShell(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'tonythethompson',
			repo: 'QuickShell',
		},
		urls: [
			`https://github.com/tonythethompson/QuickShell/releases/download/v{version}/${file}-Setup-{version}-x64.exe`,
			`https://github.com/tonythethompson/QuickShell/releases/download/v{version}/${file}-Setup-{version}-arm64.exe`,
		],
	});
}

export default {
	'tonythethompson.QuickShell': quickShell('QuickShell'),
	'tonythethompson.QuickShellforCmdPal': quickShell('QuickShellforCmdPal'),
	'tonythethompson.QuickShellforRun': quickShell('QuickShellforRun'),
};
