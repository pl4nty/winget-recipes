export default {
	'ESET.Security': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			'https://download.eset.com/com/eset/tools/installers/live_eis/latest/eset_internet_security_live_installer.exe',
		],
		state: {
			source: 'response-header',
			url: 'https://download.eset.com/com/eset/tools/installers/live_eis/latest/eset_internet_security_live_installer.exe',
			header: 'etag',
		},
		replace: true,
	}),
	'ESET.Security.SmallBusiness': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_nt64.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
			{
				url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_arm64.exe',
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: 'https://download.eset.com/com/eset/apps/home/esbs/windows/latest/esbs_nt64.exe',
			header: 'etag',
		},
		replace: true,
	}),
};
