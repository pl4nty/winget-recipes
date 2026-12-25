export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://regedix.webrox.fr/',
		regex:
			/download\.php\?v=(?<version>\d+(?:\.\d+)+)&file=[\d.]+\/Regedix-(?<short>\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		{
			url: 'https://regedix.webrox.fr/download.php?v={version}&file={version}/Regedix-{captures.short}-x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://regedix.webrox.fr/download.php?v={version}&file={version}/Regedix-{captures.short}-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
