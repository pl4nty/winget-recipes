function office(file: string, otherFile: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			`https://www.softmaker.net/down/softmaker-office-${file}.msi`,
			`https://www.softmaker.net/down/softmaker-office-${otherFile}.msi`,
		],
		state: {
			source: 'response-header',
			url: `https://www.softmaker.net/down/softmaker-office-${file}.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'SoftMaker.Office.2021': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: 'https://www.softmaker.net/down/ofw2021_64.msi',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://www.softmaker.net/down/ofw2021_32.msi',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://www.softmaker.net/down/ofw2021_64.msi',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.softmaker.com/en/download/servicepacks',
		},
	}),
	'SoftMaker.Office.2024': office('2024-64', '2024-32'),
	'SoftMaker.Office.NX': office('nx-32', 'nx-64'),
};
