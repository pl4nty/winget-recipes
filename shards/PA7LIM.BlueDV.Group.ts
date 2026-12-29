export default {
	'PA7LIM.BlueDV': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://software.pa7lim.nl/BlueDV/BETA/Windows/',
			regex: /href="BlueDV-(\d+)-BETA\.zip"/i,
		},
		version: '1.0.0.{version}',
		urls: [
			{
				url: 'https://software.pa7lim.nl/BlueDV/BETA/Windows/BlueDV-{version}-BETA.zip',
				nestedInstallerMatches: ['.msi'],
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://software.pa7lim.nl/BlueDV/BETA/Windows/CHANGES.txt',
		},
	}),
	'PA7LIM.BlueDV.AMBEServer': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://software.pa7lim.nl/BlueDV-AMBEServer/',
			regex: /href="BlueDVAMBEServer-(?<raw>(?<a>\d)(?<b>\d)(?<c>\d)(?<d>\d+))\.zip"/i,
		},
		version: '{captures.a}.{captures.b}.{captures.c}.{captures.d}',
		urls: ['https://software.pa7lim.nl/BlueDV-AMBEServer/BlueDVAMBEServer-{captures.raw}.zip'],
		releaseNotes: {
			releaseNotesUrl: 'https://software.pa7lim.nl/BlueDV-AMBEServer/README.txt',
		},
	}),
};
