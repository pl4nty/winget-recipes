export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oschwartz10612',
		repo: 'poppler-windows',
	},
	urls: [
		{
			url: 'https://github.com/oschwartz10612/poppler-windows/releases/download/v{version}/Release-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/oschwartz10612/poppler-windows/releases/download/v{version}/Release-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
