export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M7MMAD-OMAR',
		repo: 'kawaro',
	},
	urls: [
		'https://github.com/M7MMAD-OMAR/kawaro/releases/download/v{version}/kawaro-{version}-windows-x64.msi',
	],
});
