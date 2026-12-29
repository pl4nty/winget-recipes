export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.claws-mail.org/win32/',
		regex: /file=win32\/claws-mail-(\d+(?:\.\d+)+-\d+)-64bit\.exe/i,
	},
	urls: [
		{
			url: 'https://www.claws-mail.org/win32/claws-mail-{version}-64bit.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.claws-mail.org/win32/claws-mail-{version}-32bit.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
