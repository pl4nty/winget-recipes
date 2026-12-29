export default {
	'RoyalApps.RoyalTS.5': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231.md',
			regex: /RoyalTSInstaller_(5\.\d+\.\d+\.\d+)\.msi/i,
		},
		urls: [
			{
				url: 'https://download.royalapps.com/RoyalTS/RoyalTSInstaller_{version}.msi',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231',
		},
	}),
	'RoyalApps.RoyalTS.6': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231.md',
			regex: /RoyalTSInstaller_(?<version>(?<major>6)\.0?(?<minor>\d+)\.(?<rest>\d+\.\d+))\.msi/i,
		},
		version: '{captures.major}.{captures.minor}.{captures.rest}',
		urls: ['https://download.royalapps.com/RoyalTS/RoyalTSInstaller_{version}.msi'],
		releaseNotes: {
			releaseNotesUrl:
				'https://community.royalapps.com/t/royal-ts-v6-and-earlier-previous-versions/231',
		},
	}),
	'RoyalApps.RoyalTS.7': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.royalapps.com/ts/win/download',
			regex:
				/RoyalTSInstaller_(?<file>(?<version>7)\.0*(?<minor>\d+)\.(?<build>\d+\.\d+))_x64\.msi/i,
		},
		version: '{version}.{captures.minor}.{captures.build}',
		urls: [
			'https://download.royalapps.com/royalts/RoyalTSInstaller_{captures.file}_x64.msi',
			'https://download.royalapps.com/royalts/RoyalTSInstaller_{captures.file}_ARM64.msi',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.royalapps.com/go/kb-ts-win-v7-releasenotes',
		},
	}),
};
