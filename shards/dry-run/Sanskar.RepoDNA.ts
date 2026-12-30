export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanskarIN',
		repo: 'RepoDNA',
	},
	urls: [
		'https://github.com/sanskarIN/RepoDNA/releases/download/v{version}/RepoDNA_{version}_x64_en-US.msi',
		'https://github.com/sanskarIN/RepoDNA/releases/download/v{version}/RepoDNA_{version}_arm64_en-US.msi',
	],
});
