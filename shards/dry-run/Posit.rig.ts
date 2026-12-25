export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'r-lib',
		repo: 'rig',
	},
	urls: ['https://github.com/r-lib/rig/releases/download/v{version}/rig-windows-{version}.exe'],
});
