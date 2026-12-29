function lanCommander(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'LANCommander',
			repo: 'LANCommander',
		},
		urls: [
			`https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.${file}-{version}-x64-Setup.exe`,
			`https://github.com/LANCommander/LANCommander/releases/download/v{version}/LANCommander.${file}-{version}-arm64-Setup.exe`,
		],
	});
}

export default {
	'LANCommander.Launcher': lanCommander('Launcher'),
	'LANCommander.Server': lanCommander('Server'),
};
