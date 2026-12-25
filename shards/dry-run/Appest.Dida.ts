export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.dida365.com/static/getApp/download?type=win',
			'https://www.dida365.com/static/getApp/download?type=win64',
		],
		regex:
			/\/dida_win_setup_release_x(?:86|64)_(?<version>(?<major>\d)(?<minor>\d)(?<patch>\d)(?<build>\d))\.exe$/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.{captures.build}',
});
