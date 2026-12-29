export default {
	'matchmycolor.Colibri': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.datacolor.com/business-solutions/customer-support/colibri-software-downloads/',
			regex: /cdn\.matchmycolor\.com\/colibri\/(\d+\.\d+\.\d+)\/Colibri_DotNet_\1\.exe/i,
		},
		version: '{version}.0',
		urls: [
			{
				url: 'https://cdn.matchmycolor.com/colibri/{version}/Colibri_DotNet_{version}.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
	}),
	'matchmycolor.Colibri.3': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.datacolor.com/business-solutions/customer-support/colibri-software-downloads/',
			regex: /cdn\.matchmycolor\.com\/downloads\/ColibriInstaller_(3\.\d+\.\d+\.\d+)\.exe/i,
		},
		urls: [
			{
				url: 'https://cdn.matchmycolor.com/downloads/ColibriInstaller_{version}.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
	}),
};
