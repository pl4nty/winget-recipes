export default {
	'CloudBees.WindowsServiceWrapper': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'winsw',
			repo: 'winsw',
		},
		version: '{version}.0',
		urls: ['https://github.com/winsw/winsw/releases/download/{github.rawTag}/WinSW-x64.exe'],
	}),
	'CloudBees.WindowsServiceWrapper.3': defineShard({
		strategy: 'github-release',
		version: {
			source: 'file',
		},
		github: {
			owner: 'winsw',
			repo: 'winsw',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^v?(?=3\.)/,
		},
		urls: [
			{
				url: 'https://github.com/winsw/winsw/releases/download/{github.rawTag}/WinSW-x64.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://github.com/winsw/winsw/releases/download/{github.rawTag}/WinSW-x86.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
	}),
};
