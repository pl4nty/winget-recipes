export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AllanChain',
		repo: 'sane-break',
	},
	urls: [
		'https://github.com/AllanChain/sane-break/releases/download/{github.rawTag}/sane-break-windows-installer.exe',
	],
});
