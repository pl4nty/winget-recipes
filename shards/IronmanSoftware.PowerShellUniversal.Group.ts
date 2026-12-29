export default {
	'IronmanSoftware.PowerShellUniversal': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://devolutions.net/productinfo.htm',
			regex: /PSU\.Version=(?<version>\d+\.\d+\.\d+)\.(?<revision>\d+)/i,
		},
		urls: [
			{
				url: 'https://cdn.devolutions.net/download/Devolutions.PowerShellUniversal.{version}.{captures.revision}.msi',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
	'IronmanSoftware.PowerShellUniversal.Desktop': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://imsreleases.blob.core.windows.net/universal/production/v4-version.txt',
			regex: /^\W*(?<version>\d+\.\d+\.\d+)\s*$/i,
		},
		urls: [
			'https://imsreleases.blob.core.windows.net/universal/production/{version}/PowerShellUniversal.Desktop.{version}.exe',
		],
	}),
};
