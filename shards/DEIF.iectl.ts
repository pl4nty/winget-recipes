export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deif',
		repo: 'iectl',
	},
	urls: [
		'https://github.com/deif/iectl/releases/download/{github.rawTag}/iectl_{version}_windows_386.zip',
		'https://github.com/deif/iectl/releases/download/{github.rawTag}/iectl_{version}_windows_amd64.zip',
		'https://github.com/deif/iectl/releases/download/{github.rawTag}/iectl_{version}_windows_arm64.zip',
	],
});
