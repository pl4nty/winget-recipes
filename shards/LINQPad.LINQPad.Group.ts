export default {
	'LINQPad.LINQPad.5': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: ['https://cdn.linqpad.net/public/LINQPad5Setup.exe'],
		state: {
			source: 'response-header',
			url: 'https://cdn.linqpad.net/public/LINQPad5Setup.exe',
			header: 'last-modified',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.linqpad.net/LINQPad5.aspx',
		},
		replace: true,
	}),
	'LINQPad.LINQPad.8': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.linqpad.net/Download.aspx',
			regex: /lblLINQPad8Version">(\d+(?:\.\d+)+)</i,
		},
		urls: ['https://cdn.linqpad.net/public/LINQPad8Setup.exe'],
	}),
	'LINQPad.LINQPad.9': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.linqpad.net/GetFile.aspx?LINQPad9Setup.exe'],
			regex: /\/LINQPad9Setup\.exe\?cache=(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)$/i,
		},
		urls: [
			{
				url: 'https://cdn.linqpad.net/public/LINQPad9Setup.exe?cache={version}.{captures.build}',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.linqpad.net/LINQPad9.aspx',
		},
	}),
};
