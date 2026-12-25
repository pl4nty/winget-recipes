export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gsasl',
		repo: 'WinOptimizer_exe',
	},
	urls: [
		'https://github.com/Gsasl/WinOptimizer_exe/releases/download/{github.rawTag}/PerfectCalendar.exe',
	],
});
