export default {
	'Wfrog.Wfrog': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'wfrog',
			repo: 'wfrog',
			tagRegex: /^wfrog-/,
		},
		urls: [
			'https://github.com/wfrog/wfrog/releases/download/{github.rawTag}/wfrog_{version}_win32.zip',
		],
	}),
	'Wfrog.Wfrog.SVN': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'wfrog',
			repo: 'wfrog',
			method: 'api-list',
			tagRegex: /^wfrog-/,
			assetRegex: /^wfrog_\d+(?:\.\d+)+-svn-\d+_win32\.zip$/i,
		},
	}),
};
