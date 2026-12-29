export default {
	'VMABroadcast.VMAMonitor': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex:
				/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA Monitor Setup - (?<version>\d{8})\.exe)/i,
		},
		urls: ['https://vma-broadcast.com/wp-content/uploads/{captures.path}'],
	}),
	'VMABroadcast.VMAMonitor.TBS6508': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex:
				/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA Monitor Setup - (?<version>\d{8})\.exe)/i,
		},
		version: {
			source: 'product',
		},
		state: {
			source: 'value',
			value: '{version}',
		},
		urls: [
			{
				url: 'https://vma-broadcast.com/wp-content/uploads/{captures.path}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
};
