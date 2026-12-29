export default {
	'JRSoftware.InnoSetup': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'jrsoftware',
			repo: 'issrc',
			method: 'api-list',
			tagRegex: /^is-(?=6_)/,
			perPage: 50,
		},
		version: '{version|_|.}',
		urls: [
			'https://github.com/jrsoftware/issrc/releases/download/{github.rawTag}/innosetup-{packageVersion}.exe',
		],
	}),
	'JRSoftware.InnoSetup.7': defineShard({
		strategy: 'github-release',
		version: {
			source: 'product',
		},
		github: {
			owner: 'jrsoftware',
			repo: 'issrc',
			method: 'api-latest',
			assetRegex: /^(?:innosetup\-\d+\.\d+\.\d+\-x64\.exe)$/i,
		},
	}),
};
