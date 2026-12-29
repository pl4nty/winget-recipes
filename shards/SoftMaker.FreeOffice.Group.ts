export default {
	'SoftMaker.FreeOffice.2021': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: 'https://www.softmaker.net/down/freeoffice2021.msi',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://www.softmaker.net/down/freeoffice2021.msi',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.freeoffice.com/en/download/servicepacks',
		},
	}),
	'SoftMaker.FreeOffice.2024': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: 'https://www.softmaker.net/down/freeoffice2024.msi',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://www.softmaker.net/down/freeoffice2024.msi',
			header: 'etag',
		},
		replace: true,
	}),
};
