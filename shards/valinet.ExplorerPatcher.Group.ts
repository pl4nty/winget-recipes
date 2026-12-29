export default {
	'valinet.ExplorerPatcher': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'valinet',
			repo: 'ExplorerPatcher',
		},
		urls: [
			'https://github.com/valinet/ExplorerPatcher/releases/download/{github.rawTag}/ep_setup.exe',
			{
				url: 'https://github.com/valinet/ExplorerPatcher/releases/download/{github.rawTag}/ep_setup_arm64.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	}),
	'valinet.ExplorerPatcher.Prerelease': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'valinet',
			repo: 'ExplorerPatcher',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/valinet/ExplorerPatcher/releases/download/{github.rawTag}/ep_setup.exe',
			{
				url: 'https://github.com/valinet/ExplorerPatcher/releases/download/{github.rawTag}/ep_setup_arm64.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
	}),
};
