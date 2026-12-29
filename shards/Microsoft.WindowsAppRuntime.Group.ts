export default {
	'Microsoft.WindowsAppRuntime.1.0': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-0?pivots=stable',
			regex: /<h2 id="(?<anchor>version-10\d+)">Version (?<version>1\.0\.\d+)<\/h2>/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-x64.exe',
			'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-x86.exe',
			'https://aka.ms/windowsappsdk/1.0/{version}/windowsappruntimeinstall-{version}-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-0?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.1': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-1?pivots=stable',
			regex: /<h2 id="(?<anchor>version-11\d+)">Version (?<version>1\.1\.\d+)<\/h2>/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.1/{version}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.1/{version}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.1/{version}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-1?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.2': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-2?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-12\d+-\d+)">Version (?<version>1\.2\.\d+) \((?<build>1\.2\.\d+(?:\.\d+)*)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.2/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.2/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.2/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-2?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.3': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-3?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-13\d+-\d+)">Version (?<version>1\.3\.\d+) \((?<build>1\.3\.\d+)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.3/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.3/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.3/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-3?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.4': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-4?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-14\d+-\d+)">Version (?<version>1\.4\.\d+) \((?<build>1\.4\.\d+)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.4/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.4/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.4/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-4?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.5': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-5?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-15\d+-\d+)">Version (?<version>1\.5\.\d+) \((?<build>1\.5\.\d+)\)<\/h2>/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.5/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.5/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.5/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-5?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.6': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-6?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-16\d+-\d+)">Version (?<version>1\.6\.\d+) \((?<build>1\.6\.\d+)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.6/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.6/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.6/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-6?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.7': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-7?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-17\d+-\d+)">Version (?<version>1\.7\.\d+) \((?<build>1\.7\.\d+)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.7/{captures.build}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/1.7/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.7/{captures.build}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-7?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.1.8': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-8?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-18\d+-\d+)">Version (?<version>1\.8\.\d+) \((?<build>1\.8\.\d+)\)/i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/1.8/{captures.build}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/1.8/{captures.build}/windowsappruntimeinstall-arm64.exe',
			'https://aka.ms/windowsappsdk/1.8/{captures.build}/windowsappruntimeinstall-x86.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-1-8?pivots=stable#{captures.anchor}',
		},
	}),
	'Microsoft.WindowsAppRuntime.2.0': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=stable',
			regex:
				/<h2 id="(?<anchor>version-20[^"]*)">Version (?:2\.0 [^(<]*\()?(?<version>2\.0\.\d+)\)?</i,
		},
		urls: [
			'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-x86.exe',
			'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-x64.exe',
			'https://aka.ms/windowsappsdk/2.0/{version}/windowsappruntimeinstall-arm64.exe',
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0#{captures.anchor}',
		},
	}),
};
