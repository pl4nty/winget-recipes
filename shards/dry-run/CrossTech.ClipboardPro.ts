export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mitul002',
		repo: 'ClipboardPro-Official',
	},
	urls: [
		{
			url: 'https://github.com/mitul002/ClipboardPro-Official/releases/download/v{version}/ClipboardPro-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
