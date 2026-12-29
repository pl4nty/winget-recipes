export default {
	'HP.HPImageDiags.4': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://ftp.hp.com/pub/idr/ImageDiags4/ImageDiags.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://ftp.hp.com/pub/idr/ImageDiags4/ImageDiags.exe',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://ftp.hp.com/pub/caps-softpaq/cmit/support/HP_ImageDiags.html#:~:text=VERSION-,4.0.1.02,-Release',
		},
		replace: true,
	}),
	'HP.HPImageDiags.5': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://ftp.hp.com/pub/idr/ImageDiags5/ImageDiags.exe'],
		state: {
			source: 'response-header',
			url: 'https://ftp.hp.com/pub/idr/ImageDiags5/ImageDiags.exe',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://ftp.hp.com/pub/caps-softpaq/cmit/support/HP_ImageDiags.html#:~:text=VERSION-,5.0.0.26,-Release',
		},
		replace: true,
	}),
	'HP.HPImageDiags.ReportViewer': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://ftp.hp.com/pub/caps-softpaq/cmit/support/HP_ImageDiags.html',
			regex:
				/<td>(\d+(?:\.\d+)+)<\/td>\s*<td>[^<]*<\/td>\s*<td>[^<]*<\/td>\s*<td>ImageDiags Report Viewer<\/td>/i,
		},
		urls: ['https://ftp.hp.com/pub/idr/IDRViewer/IDRViewer.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://ftp.hp.com/pub/caps-softpaq/cmit/support/HP_ImageDiags.html',
		},
	}),
};
