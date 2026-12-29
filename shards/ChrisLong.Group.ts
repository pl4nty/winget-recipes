function chrisLong(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ssesetup.com/download.html',
			regex: new RegExp(
				String.raw`${name}[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)`,
				'i',
			),
		},
		urls: [`https://www.ssesetup.com/downloads/${name}{version|.|}.exe`],
	});
}

export default {
	'ChrisLong.EZSignIt': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ssesetup.com/download.html',
			regex: /EZSignIt(?<version>(?<major>\d+)(?<minor>\d))\.exe/i,
		},
		version: '{captures.major}.{captures.minor}',
		urls: [
			{
				url: 'https://www.ssesetup.com/downloads/EZSignIt{captures.version}.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: 'https://www.ssesetup.com/downloads/EZSignIt{captures.version}noinstall.zip',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ssesetup.com/download.html',
		},
	}),
	'ChrisLong.NTFSHiddenDataFinder': chrisLong('NTFSHiddenDataFinder'),
	'ChrisLong.SimpleDataBackup': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ssesetup.com/download.html',
			regex: /SimpleDataBackup[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.simpledatabackup.net/downloads/SimpleDataBackup{version|.|-}.exe'],
	}),
	'ChrisLong.SSESetup': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.ssesetup.com/download.html',
			regex: /SSESetup[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)/i,
		},
		urls: ['https://www.ssesetup.com/downloads/SSESetup{version|.|-}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.ssesetup.com/changelog.html',
		},
	}),
	'ChrisLong.TextMorph': chrisLong('TextMorph'),
};
