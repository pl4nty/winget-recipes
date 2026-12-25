export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxygen-dioxide',
		repo: 'utaformatix-electron',
	},
	urls: [
		'https://github.com/oxygen-dioxide/utaformatix-electron/releases/download/{version}/UtaFormatix-{version}-win32-x64.exe',
	],
});
