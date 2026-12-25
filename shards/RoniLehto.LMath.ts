export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lehtoroni',
		repo: 'lmath-issues',
	},
	urls: [
		'https://github.com/lehtoroni/lmath-issues/releases/download/{github.rawTag}/LMath_Windows_r{version}-release.exe',
	],
});
