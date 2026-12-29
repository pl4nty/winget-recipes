export default {
	'Alex313031.Thorium': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'gz83',
			repo: 'thorium',
			tagRegex: /^M/,
		},
		urls: [
			'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_SSE3_mini_installer.exe',
			'https://github.com/gz83/thorium/releases/download/{github.rawTag}/Thorium_SSE3_{version}.zip',
		],
	}),
	'Alex313031.Thorium.AVX2': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'gz83',
			repo: 'thorium',
			method: 'api-list',
			tagRegex: /^M(?=\d)/,
			perPage: 100,
		},
		urls: [
			'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_AVX2_mini_installer.exe',
		],
	}),
	'Alex313031.Thorium.SSE4': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'gz83',
			repo: 'thorium',
			tagRegex: /^M/,
		},
		urls: [
			'https://github.com/gz83/thorium/releases/download/{github.rawTag}/thorium_SSE4_mini_installer.exe',
		],
	}),
};
