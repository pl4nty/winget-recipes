// The SDK page links each build through go.microsoft.com, so the installer URL is the redirect's destination.
function archivedSdk(regex: RegExp, build: string) {
	return defineShard({
		strategy: async () => {
			const page = await fetch(
				'https://learn.microsoft.com/en-us/windows/apps/windows-sdk/downloads-archive',
			).then((response) => response.text());
			const {
				captures: { version, link },
			} = Anthelion.match(page, regex, `No Windows SDK ${build} build found`);
			const response = await fetch(`https://go.microsoft.com/fwlink/?linkid=${link}`, {
				method: 'HEAD',
				redirect: 'manual',
			});
			const url = response.headers.get('location');
			if (!url) throw new Error(`No installer redirect for Windows SDK ${version}`);

			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [url],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-sdk/downloads-archive',
		},
	});
}

// The SDK page links each build through go.microsoft.com, so the installer URL is the redirect's destination.
function currentSdk(build: string) {
	return defineShard({
		strategy: async () => {
			const page = await fetch(
				'https://learn.microsoft.com/en-us/windows/apps/windows-sdk/downloads',
			).then((response) => response.text());
			const {
				captures: { version, link },
			} = Anthelion.match(
				page,
				new RegExp(
					String.raw`Windows SDK for Windows 11 \((?<version>10\.0\.${build}\.\d+)\)<\/strong>[\s\S]*?linkid=(?<link>\d+)`,
					'i',
				),
				`No Windows SDK ${build} build found`,
			);
			const response = await fetch(`https://go.microsoft.com/fwlink/?linkid=${link}`, {
				method: 'HEAD',
				redirect: 'manual',
			});
			const url = response.headers.get('location');
			if (!url) throw new Error(`No installer redirect for Windows SDK ${version}`);

			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [url],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://learn.microsoft.com/en-us/windows/apps/windows-sdk/release-notes#build-${version.replaceAll('.', '')}`,
		}),
	});
}

export default {
	'Microsoft.WindowsSDK.10.0.17134': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			'https://download.microsoft.com/download/5/A/0/5A08CEF4-3EC9-494A-9578-AB687E716C12/windowssdk/winsdksetup.exe',
		],
		state: {
			source: 'response-header',
			url: 'https://download.microsoft.com/download/5/A/0/5A08CEF4-3EC9-494A-9578-AB687E716C12/windowssdk/winsdksetup.exe',
			header: 'etag',
		},
		replace: true,
	}),
	'Microsoft.WindowsSDK.10.0.19041': archivedSdk(
		/servicing updates (?<version>10\.0\.19041\.\d+)[\s\S]*?linkid=(?<link>\d+)/i,
		'19041',
	),
	'Microsoft.WindowsSDK.10.0.20348': currentSdk('20348'),
	'Microsoft.WindowsSDK.10.0.22000': archivedSdk(
		/conjunction with Windows 11\. Includes servicing update (?<version>10\.0\.22000\.\d+)[\s\S]*?linkid=(?<link>\d+)/i,
		'22000',
	),
	'Microsoft.WindowsSDK.10.0.22621': archivedSdk(
		/Windows SDK for Windows 11 \((?<version>10\.0\.22621\.\d+)\)<\/strong>[\s\S]*?linkid=(?<link>\d+)/i,
		'22621',
	),
	'Microsoft.WindowsSDK.10.0.26100': currentSdk('26100'),
	'Microsoft.WindowsSDK.10.0.28000': currentSdk('28000'),
};
