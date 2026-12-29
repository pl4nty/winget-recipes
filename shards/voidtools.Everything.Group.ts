export default {
	'voidtools.Everything.Alpha': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.voidtools.com/everything-1.5/',
			regex: /Everything-(\d+\.\d+\.\d+\.\d+[ab])\.x64-Setup\.exe/i,
		},
		urls: [
			'https://www.voidtools.com/Everything-{version}.x86-Setup.exe',
			'https://www.voidtools.com/Everything-{version}.x64-Setup.exe',
		],
	}),
	'voidtools.Everything.Beta': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.voidtools.com/everything-1.5a/',
			regex: /Everything-(?<version>\d+\.\d+\.\d+\.\d+[a-z]*)\.x64-Setup\.exe/i,
		},
		urls: [
			{
				url: 'https://www.voidtools.com/Everything-{version}.x86.zip',
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.x86-Setup.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.x64.zip',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.x64-Setup.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.ARM.zip',
				overrides: {
					Architecture: 'arm',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.ARM-Setup.exe',
				overrides: {
					Architecture: 'arm',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.ARM64.zip',
				overrides: {
					Architecture: 'arm64',
				},
			},
			{
				url: 'https://www.voidtools.com/Everything-{version}.ARM64-Setup.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.voidtools.com/forum/viewtopic.php?f=12&t=9787#changes',
		},
	}),
	'voidtools.Everything.Cli': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'voidtools',
			repo: 'ES',
		},
		urls: [
			'https://github.com/voidtools/ES/releases/download/{version}/ES-{version}.x86.zip',
			'https://github.com/voidtools/ES/releases/download/{version}/ES-{version}.x64.zip',
			'https://github.com/voidtools/ES/releases/download/{version}/ES-{version}.ARM.zip',
			'https://github.com/voidtools/ES/releases/download/{version}/ES-{version}.ARM64.zip',
		],
	}),
};
