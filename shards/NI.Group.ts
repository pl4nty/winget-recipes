function ni(page: string, name: string, folder: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.ni.com/en/support/downloads/drivers/download.${page}.html`,
			regex: new RegExp(
				String.raw`\/ni-${name}\/(?<short>\d+\.\d+)\/offline\/ni-${name}_(?<version>\d+\.\d+\.\d+)_offline\.iso(?![\s\S]*\/ni-${name}\/\d+\.\d+\/offline\/ni-${name}_\d)`,
				'i',
			),
		},
		urls: [
			{
				url: `https://download.ni.com/support/nipkg/products/ni-${folder}/ni-${name}/{captures.short}/online/ni-${name}_{captures.short}_online.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'NI.ni-daqmx': ni('ni-daqmx', 'daqmx', 'd'),
	'NI.ni-pxiplatformservices': ni('pxi-platform-services', 'pxiplatformservices', 'p'),
	'NI.ni-serial': ni('ni-serial', 'serial', 's'),
	'NI.ni-visa': ni('ni-visa', 'visa', 'v'),
	'NI.ni-xnet': ni('ni-xnet', 'xnet', 'x'),
};
