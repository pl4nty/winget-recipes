export default {
	'NVAccess.NVDA': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nvaccess',
			repo: 'nvda',
			tagRegex: /^release-/,
		},
		urls: ['https://github.com/nvaccess/nvda/releases/download/{github.rawTag}/nvda_{version}.exe'],
	}),
	'NVAccess.NVDA.RC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'nvaccess',
			repo: 'nvda',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^release-(?=\d+\.\d+(?:\.\d+)?rc\d+$)/,
		},
		urls: ['https://github.com/nvaccess/nvda/releases/download/{github.rawTag}/nvda_{version}.exe'],
	}),
};
