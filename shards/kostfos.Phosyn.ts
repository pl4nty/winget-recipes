export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kostfos',
		repo: 'photo-synch',
		method: 'api-list',
		tagRegex: /^phosyn_/,
	},
	version: '{version|_|.}',
	urls: [
		'https://github.com/kostfos/photo-synch/releases/download/{github.rawTag}/Phosyn.Server_{version|_|.}_x64_en-US.msi',
	],
});
