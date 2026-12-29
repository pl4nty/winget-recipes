export default {
	'JAMSoftware.TreeSize': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.jam-software.com/treesize/changes.shtml',
			regex: /collapsed-item__ttl">Version (?<version>\d+(?:\.\d+)+)</i,
		},
		urls: ['https://downloads.jam-software.de/treesize/TreeSize-Setup.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.jam-software.com/treesize/changes.shtml',
		},
	}),
	'JAMSoftware.TreeSize.Free': defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			{
				url: 'https://downloads.jam-software.de/treesize_free/TreeSizeFreeSetup.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://downloads.jam-software.de/treesize_free/TreeSizeFreeSetup.exe',
			header: 'etag',
		},
	}),
};
