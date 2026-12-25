export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KalmixTech',
		repo: 'Kalmix-TRACE',
	},
	urls: [
		'https://github.com/KalmixTech/Kalmix-TRACE/releases/download/{github.rawTag}/KALMIX.Trace.{version}.Windows.x86.exe',
	],
});
