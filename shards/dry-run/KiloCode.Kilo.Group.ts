export default {
	'KiloCode.Kilo': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Kilo-Org',
			repo: 'kilocode',
			method: 'api-list',
			tagRegex: /^v/,
		},
		urls: [
			'https://github.com/Kilo-Org/kilocode/releases/download/v{version}/kilo-windows-x64.zip',
			'https://github.com/Kilo-Org/kilocode/releases/download/v{version}/kilo-windows-arm64.zip',
		],
	}),
	'KiloCode.Kilo.Baseline': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Kilo-Org',
			repo: 'kilocode',
			method: 'api-list',
			tagRegex: /^v/,
		},
		urls: [
			'https://github.com/Kilo-Org/kilocode/releases/download/v{version}/kilo-windows-x64-baseline.zip',
		],
	}),
};
