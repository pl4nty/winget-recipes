export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miniscruff',
		repo: 'changie',
	},
	urls: [
		'https://github.com/miniscruff/changie/releases/download/v{version}/changie_{version}_windows_arm64.zip',
		'https://github.com/miniscruff/changie/releases/download/v{version}/changie_{version}_windows_386.zip',
		'https://github.com/miniscruff/changie/releases/download/v{version}/changie_{version}_windows_amd64.zip',
	],
});
