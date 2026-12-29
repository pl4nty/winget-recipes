export default {
	'ClipTeam.ClipCC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Clipteam',
			repo: 'clipcc-desktop',
		},
		urls: [
			'https://github.com/Clipteam/clipcc-desktop/releases/download/{github.rawTag}/clipcc-{version}-win-x64.exe',
			'https://github.com/Clipteam/clipcc-desktop/releases/download/{github.rawTag}/clipcc-{version}-win-ia32.exe',
		],
	}),
	'ClipTeam.ClipCC.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Clipteam',
			repo: 'clipcc-desktop',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/Clipteam/clipcc-desktop/releases/download/{github.rawTag}/clipcc-{version}-win-x64.exe',
			'https://github.com/Clipteam/clipcc-desktop/releases/download/{github.rawTag}/clipcc-{version}-win-ia32.exe',
		],
	}),
};
