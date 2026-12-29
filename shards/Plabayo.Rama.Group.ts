export default {
	'Plabayo.Rama': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'plabayo',
			repo: 'rama',
			tagRegex: /^rama-/,
		},
		urls: [
			'https://github.com/plabayo/rama/releases/download/{github.rawTag}/rama.x86_64-pc-windows-msvc.zip',
			'https://github.com/plabayo/rama/releases/download/{github.rawTag}/rama.aarch64-pc-windows-msvc.zip',
		],
	}),
	'Plabayo.Rama.Preview': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'plabayo',
			repo: 'rama',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^rama-(?=\d+\.\d+\.\d+-)/,
		},
		urls: [
			'https://github.com/plabayo/rama/releases/download/rama-{version}/rama.x86_64-pc-windows-msvc.zip',
			'https://github.com/plabayo/rama/releases/download/rama-{version}/rama.aarch64-pc-windows-msvc.zip',
		],
	}),
};
