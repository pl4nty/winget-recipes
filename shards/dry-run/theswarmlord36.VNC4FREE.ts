export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'theswarmlord36',
		repo: 'VNC4FREE',
	},
	urls: [
		{
			url: 'https://github.com/theswarmlord36/VNC4FREE/releases/download/v{version}/VNC4FREE.Setup.-.Program.Files.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
