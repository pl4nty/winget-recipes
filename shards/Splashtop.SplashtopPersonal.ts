export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://my.splashtop.com/stp-src/win'],
		method: 'get',
		regex:
			/\/Splashtop_Personal_Win_v(?<version>(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)\.(?<build>\d+))\.exe$/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}00.{captures.build}',
});
