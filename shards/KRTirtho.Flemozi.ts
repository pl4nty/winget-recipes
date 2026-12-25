export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KRTirtho',
		repo: 'flemozi',
	},
	urls: [
		'https://github.com/KRTirtho/flemozi/releases/download/{github.rawTag}/Flemozi-windows-x86_64-setup.exe',
	],
});
