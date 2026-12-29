export default {
	'CologneCodeCompany.XYplorer': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.xyplorer.com/download.php?bit=64',
			regex: /(\d+\.\d+\.\d{4}) \(64-bit/i,
		},
		urls: [
			{
				url: 'https://www.xyplorer.com/download/xyplorer64_{version}.zip',
				nestedInstallerMatches: ['_Install.exe'],
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.xyplorer.com/whatsnew.php',
		},
	}),
	'CologneCodeCompany.XYplorerPortable': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.xyplorer.com/download.php?bit=64',
			regex: /(\d+\.\d+\.\d{4}) \(64-bit/i,
		},
		urls: [
			{
				url: 'https://www.xyplorer.com/download/xyplorer64_{version}_noinstall.zip',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.xyplorer.com/whatsnew.php',
		},
	}),
};
