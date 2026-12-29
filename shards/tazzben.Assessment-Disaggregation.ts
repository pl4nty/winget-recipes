export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tazzben',
		repo: 'Assessment-Disaggregation',
	},
	urls: [
		'https://github.com/tazzben/Assessment-Disaggregation/releases/download/{github.rawTag}/Assessment_Disaggregation-win32-x64-{version}.Setup.exe',
	],
});
