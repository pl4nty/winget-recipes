export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sonosaurus',
		repo: 'sonobus',
	},
	urls: [
		{
			url: 'https://github.com/sonosaurus/sonobus/releases/download/{version}/sonobus-{version}-win.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/sonosaurus/sonobus/releases/download/{version}/sonobus-{version}-win.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
