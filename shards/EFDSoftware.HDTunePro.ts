export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hdtune.com/download.html',
		regex:
			/files\/(?<name>[Hh][Dd][Tt]une[Pp]ro)_(?<version>(?<major>\d)(?<minor>\d{2}))_trial\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		{
			url: 'https://www.hdtune.com/files/{captures.name}_{captures.major}{captures.minor}_trial.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
