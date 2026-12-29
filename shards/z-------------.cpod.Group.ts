export default {
	'z-------------.cpod': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'z-------------',
			repo: 'CPod',
		},
		urls: [
			'https://github.com/z-------------/CPod/releases/download/v{version}/CPod-Setup-{version}.exe',
		],
	}),
	'z-------------.cpod.Pre-release': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'z-------------',
			repo: 'CPod',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/z-------------/CPod/releases/download/{github.rawTag}/CPod-Setup-{version}.exe',
		],
	}),
};
