export default {
	'CollapseLauncher.Collapse': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'CollapseLauncher',
			repo: 'Collapse',
			tagRegex: /^CL-v/,
		},
		urls: [
			'https://github.com/CollapseLauncher/Collapse/releases/download/CL-v{version}/CollapseLauncher-stable-Setup.exe',
		],
	}),
	'CollapseLauncher.Collapse.Preview': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'CollapseLauncher',
			repo: 'Collapse',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^CL-v(?=.*-pre$)/,
		},
		urls: [
			'https://github.com/CollapseLauncher/Collapse/releases/download/{github.rawTag}/CollapseLauncher-preview-Setup.exe',
		],
	}),
};
