export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marco-calautti',
		repo: 'DeltaPatcher',
	},
	urls: [
		'https://github.com/marco-calautti/DeltaPatcher/releases/download/v{version}/windows_bin_x86_64.zip',
		'https://github.com/marco-calautti/DeltaPatcher/releases/download/v{version}/windows_bin_x86.zip',
	],
});
