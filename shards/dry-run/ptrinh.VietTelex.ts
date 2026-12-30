export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ptrinh',
		repo: 'viettelex',
		method: 'api-list',
		tagRegex: /^windows-v/,
	},
	urls: [
		'https://github.com/ptrinh/viettelex/releases/download/{github.rawTag}/VietTelex-{version}-x64.msi',
		'https://github.com/ptrinh/viettelex/releases/download/{github.rawTag}/VietTelex-{version}-arm64.msi',
	],
});
