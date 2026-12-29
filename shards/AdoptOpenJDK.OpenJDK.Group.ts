export default {
	'AdoptOpenJDK.OpenJDK.8': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk8-binaries',
			method: 'api-list',
			tagRegex: /^jdk8u(?=\d+-b\d+$)/,
			perPage: 100,
		},
		version: '8.0.{version|-b|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk8-binaries/releases/download/{github.rawTag}/OpenJDK8U-jdk_x64_windows_hotspot_8u{version|-|}.msi',
			'https://github.com/AdoptOpenJDK/openjdk8-binaries/releases/download/{github.rawTag}/OpenJDK8U-jdk_x86-32_windows_hotspot_8u{version|-|}.msi',
		],
	}),
	'AdoptOpenJDK.OpenJDK.14': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk14-binaries',
			method: 'api-list',
			tagRegex: /^jdk-(?=\d+(?:\.\d+)*\+\d+$)/,
			perPage: 100,
		},
		version: '{version|+|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk14-binaries/releases/download/{github.rawTag}/OpenJDK14U-jdk_x64_windows_hotspot_{version|+|_}.msi',
		],
	}),
	'AdoptOpenJDK.OpenJDK.15': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk15-binaries',
			method: 'api-list',
			tagRegex: /^jdk-(?=\d+(?:\.\d+)*\+\d+$)/,
			perPage: 100,
		},
		version: '{version|+|.}',
		urls: [
			'https://github.com/AdoptOpenJDK/openjdk15-binaries/releases/download/{github.rawTag}/OpenJDK15U-jdk_x64_windows_hotspot_{version|+|_}.msi',
		],
	}),
	'AdoptOpenJDK.OpenJDK.17': defineShard({
		strategy: 'github-release',
		version: {
			source: 'display',
		},
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk17-binaries',
			method: 'api-list',
			kind: 'all',
			assetRegex:
				/^(?:OpenJDK\-jdk_x64_windows_hotspot_\d+\-\d+\-\d+\-\d+\-\d+\.msi|OpenJDK\-jdk_x86\-\d+_windows_hotspot_\d+\-\d+\-\d+\-\d+\-\d+\.msi)$/i,
		},
	}),
	'AdoptOpenJDK.OpenJDK.17.OpenJ9': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'AdoptOpenJDK',
			repo: 'openjdk17-binaries',
			method: 'api-list',
			kind: 'prerelease',
			assetRegex: /^OpenJDK-jdk_x64_windows_openj9_[\d-]+\.msi$/i,
		},
		version: {
			source: 'display',
		},
	}),
};
