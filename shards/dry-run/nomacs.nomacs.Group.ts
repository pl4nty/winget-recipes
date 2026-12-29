export default {
	'nomacs.nomacs': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nomacs',
			repo: 'nomacs',
		},
		urls: ['https://github.com/nomacs/nomacs/releases/download/{version}/nomacs-setup-x64.msi'],
	}),
	'nomacs.nomacs.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nomacs',
			repo: 'nomacs',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: ['https://github.com/nomacs/nomacs/releases/download/{version}/nomacs-setup-x64.msi'],
	}),
};
