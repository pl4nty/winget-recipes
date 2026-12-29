export default {
	'seerge.g-helper': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'seerge',
			repo: 'g-helper',
		},
		urls: ['https://github.com/seerge/g-helper/releases/download/v{version}/GHelper.exe'],
	}),
	'seerge.g-helper.PreRelease': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'seerge',
			repo: 'g-helper',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: ['https://github.com/seerge/g-helper/releases/download/v{version}/GHelper.zip'],
	}),
};
