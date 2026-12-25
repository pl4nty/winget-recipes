export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cooperspencer',
		repo: 'gickup',
	},
	urls: [
		'https://github.com/cooperspencer/gickup/releases/download/{github.rawTag}/gickup_{version}_windows_386.zip',
		'https://github.com/cooperspencer/gickup/releases/download/{github.rawTag}/gickup_{version}_windows_amd64.zip',
		'https://github.com/cooperspencer/gickup/releases/download/{github.rawTag}/gickup_{version}_windows_arm64.zip',
	],
});
