export default {
	'rickbutton.workspacer': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'workspacer',
			repo: 'workspacer',
		},
		urls: [
			'https://github.com/workspacer/workspacer/releases/download/{github.rawTag}/workspacer-{version}-stable.msi',
		],
	}),
	'rickbutton.workspacer.beta': defineShard({
		strategy: 'github-release',
		version: {
			source: 'display',
		},
		github: {
			owner: 'workspacer',
			repo: 'workspacer',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/workspacer/workspacer/releases/download/{github.rawTag}/workspacer-latest-unstable.msi',
		],
	}),
};
