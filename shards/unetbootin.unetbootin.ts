export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unetbootin',
		repo: 'unetbootin',
	},
	urls: [
		{
			url: 'https://github.com/unetbootin/unetbootin/releases/download/{github.rawTag}/unetbootin-windows-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
