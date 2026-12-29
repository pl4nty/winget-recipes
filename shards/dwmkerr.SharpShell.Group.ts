function server(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'dwmkerr',
			repo: 'sharpshell',
			tagRegex: /\.0$/,
		},
		urls: [`https://github.com/dwmkerr/sharpshell/releases/download/{github.rawTag}/${file}.zip`],
	});
}

export default {
	'dwmkerr.SharpShell.ServerManager': server('ServerManager'),
	'dwmkerr.SharpShell.ServerRegistrationManager': server('ServerRegistrationManager'),
};
