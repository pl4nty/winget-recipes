export default {
	'SCIA.SCIAEngineer.24': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.scia.net/en/support/downloads',
			regex: /downloads\.scia\.net\/support\/sciaengineer\/setup\/24\/release_(24\.\d+\.\d+)\.zip/i,
		},
		urls: ['https://downloads.scia.net/support/sciaengineer/setup/24/release_{version}.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.scia.net/scia-engineer/downloads',
		},
	}),
	'SCIA.SCIAEngineer.25': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.scia.net/en/support/downloads',
			regex: /setup\/25\/release_(?<version>25\.\d+\.\d+)\.zip/i,
		},
		urls: [
			{
				url: 'https://downloads.scia.net/support/sciaengineer/setup/25/release_{version}.zip',
				nestedInstallerMatches: ['DISK1/SCIAEngineer25.0.msi'],
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.scia.net/scia-engineer/downloads',
		},
	}),
	'SCIA.SCIAEngineer.26': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.scia.net/en/scia-engineer/downloads',
			regex:
				/downloads\.scia\.net\/support\/sciaengineer\/setup\/26\/release_(?<version>26\.\d+\.\d+)\.zip/i,
		},
		urls: [
			{
				url: 'https://downloads.scia.net/support/sciaengineer/setup/26/release_{version}.zip',
				nestedInstallerMatches: ['SCIAEngineer26.0.msi'],
			},
			'https://cdnstore.scia.net/sen/{version}/SCIAEngineer_{version}_setup.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.scia.net/scia-engineer/downloads',
		},
	}),
};
