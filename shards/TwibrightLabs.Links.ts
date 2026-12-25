export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://links.twibright.com/download/binaries/win32/',
		regex: /Links-(\d+(?:\.\d+)+)-64bit-install\.exe"/i,
	},
	urls: [
		{
			url: 'https://links.twibright.com/download/binaries/win32/Links-{version}-32bit-install.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://links.twibright.com/download/binaries/win32/Links-{version}-64bit-install.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
