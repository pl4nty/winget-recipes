export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.spacedesk.net/download/',
		regex: />msi Version: (\d+\.\d+\.\d+)</i,
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://downloads.spacedesk.net/downloads/spacedesk_driver_Win_10_32_v{version|.|}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://downloads.spacedesk.net/downloads/spacedesk_driver_Win_11_64_v{version|.|}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://downloads.spacedesk.net/downloads/spacedesk_driver_Win_11_ARM64_v{version|.|}.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
