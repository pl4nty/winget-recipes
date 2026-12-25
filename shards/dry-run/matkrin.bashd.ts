export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matkrin',
		repo: 'bashd',
	},
	urls: [
		'https://github.com/matkrin/bashd/releases/download/v{version}/bashd-v{version}-windows-amd64.zip',
	],
});
