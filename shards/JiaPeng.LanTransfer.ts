export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hongjiapeng',
		repo: 'LanTransfer',
	},
	urls: [
		'https://github.com/hongjiapeng/LanTransfer/releases/download/{github.rawTag}/LanTransfer-{version}-win-x64-Setup.exe',
	],
});
