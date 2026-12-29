export default {
	'Reothor.Elevate': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'FrodeHus',
			repo: 'elevate',
			tagRegex: /^v(?=\d)/,
		},
		urls: [
			'https://github.com/FrodeHus/elevate/releases/download/v{version}/Elevate-{version}-x64.msi',
			'https://github.com/FrodeHus/elevate/releases/download/v{version}/Elevate-{version}-arm64.msi',
		],
	}),
	'Reothor.Elevate.Audit': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'FrodeHus',
			repo: 'elevate',
			method: 'api-list',
			tagRegex: /^audit-v/,
		},
		urls: [
			'https://github.com/FrodeHus/elevate/releases/download/{github.rawTag}/elevate-audit-{version}-win-x64.zip',
			'https://github.com/FrodeHus/elevate/releases/download/{github.rawTag}/elevate-audit-{version}-win-arm64.zip',
		],
	}),
	'Reothor.Elevate.CLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'FrodeHus',
			repo: 'elevate',
			tagRegex: /^v(?=\d)/,
		},
		urls: [
			'https://github.com/FrodeHus/elevate/releases/download/v{version}/elevate-cli-{version}-win-x64.zip',
			'https://github.com/FrodeHus/elevate/releases/download/v{version}/elevate-cli-{version}-win-arm64.zip',
		],
	}),
};
