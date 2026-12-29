export default {
	'MSI.Kombustor.2': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://geeks3d.com/furmark/kombustor/downloads/',
			regex: /Kombustor\(v2\) (\d+(?:\.\d+)+) 32-bit/i,
		},
		version: '{version}.0',
		urls: ['https://ozone3d.net/dl/201507/MSI_Kombustor_Setup_{version}.exe'],
	}),
	'MSI.Kombustor.3': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://geeks3d.com/furmark/kombustor/downloads/',
			regex: /Kombustor\(v3\) (\d+(?:\.\d+)+) 64-bit/i,
		},
		urls: ['https://ozone3d.net/dl/201507/MSI_Kombustor_Setup_{version}_x64.exe'],
	}),
	'MSI.Kombustor.4': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.geeks3d.com/furmark/kombustor/downloads/',
			regex: /MSI Kombustor (?<version>4\.\d+\.\d+) \(setup\)/i,
		},
		urls: ['https://gpuscore.top/msi/MSI_Kombustor4_Setup_v{version}_x64.exe'],
	}),
};
