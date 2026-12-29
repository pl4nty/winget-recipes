export default {
	'BrianApps.Sizer': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.brianapps.net/sizer/',
			regex: /href=["']\/sizer\/sizer(\d+)\.msi["']/i,
		},
		version: {
			source: 'display',
		},
		urls: ['https://www.brianapps.net/sizer/sizer{version}.msi'],
	}),
	'BrianApps.Sizer.Dev': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.brianapps.net/sizer4/',
			regex: /an MSI installer <a href=["']\/sizer4\/sizer4_dev(\d+)\.msi["']/i,
		},
		version: {
			source: 'display',
		},
		urls: ['https://www.brianapps.net/sizer4/sizer4_dev{version}.msi'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.brianapps.net/sizer4/',
		},
	}),
};
