export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'mnemosyne-proj',
		file: 'mnemosyne-{version}-setup.exe',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/mnemosyne-proj/files/mnemosyne/mnemosyne-{version}/mnemosyne-{version}-setup.exe/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
