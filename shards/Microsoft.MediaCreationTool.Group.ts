export default {
	'Microsoft.MediaCreationTool': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://download.microsoft.com/download/0a8b07d9-a3bf-47b9-b71b-8e13354cec88/MediaCreationTool.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://download.microsoft.com/download/0a8b07d9-a3bf-47b9-b71b-8e13354cec88/MediaCreationTool.exe',
			header: 'etag',
		},
		replace: true,
	}),
	'Microsoft.MediaCreationTool.Windows10': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://go.microsoft.com/fwlink/?LinkId=2265055'],
			regex: /\/MediaCreationTool_(\d+H\d)\.exe$/i,
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/release-health/status-windows-10-22h2',
		},
		replace: true,
	}),
};
