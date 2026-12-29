function windowsWDK(first: string, second: string, guid: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`https://download.microsoft.com/download/7/${first}/${second}/${guid}/wdk/wdksetup.exe`],
		state: {
			source: 'response-header',
			url: `https://download.microsoft.com/download/7/${first}/${second}/${guid}/wdk/wdksetup.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

function windowsWDKStatic(folder: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			`https://download.microsoft.com/download/${folder}/KIT_BUNDLE_WDK_MEDIACREATION/wdksetup.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://download.microsoft.com/download/${folder}/KIT_BUNDLE_WDK_MEDIACREATION/wdksetup.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Microsoft.WindowsWDK.10.0.19041': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			'https://download.microsoft.com/download/c/f/8/cf80b955-d578-4635-825c-2801911f9d79/wdk/wdksetup.exe',
		],
		state: {
			source: 'response-header',
			url: 'https://download.microsoft.com/download/c/f/8/cf80b955-d578-4635-825c-2801911f9d79/wdk/wdksetup.exe',
			header: 'etag',
		},
		replace: true,
	}),
	'Microsoft.WindowsWDK.10.0.22000': windowsWDK('d', '6', '7d602355-8ae9-414c-ae36-109ece2aade6'),
	'Microsoft.WindowsWDK.10.0.22621': windowsWDK('b', 'f', '7bfc8dbe-00cb-47de-b856-70e696ef4f46'),
	'Microsoft.WindowsWDK.10.0.26100': windowsWDKStatic('41fb59c2-1723-45f9-a270-96b73ad58233'),
	'Microsoft.WindowsWDK.10.0.28000': windowsWDKStatic('eb29e759-d7ad-4541-b60c-e9774ad8c593'),
};
