export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abooodbah',
		repo: 'leanmark',
	},
	urls: [
		'https://github.com/abooodbah/leanmark/releases/download/v{version}/LeanMark-v{version}-windows-x64.zip',
	],
});
