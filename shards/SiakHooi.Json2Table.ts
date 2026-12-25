export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SiakHooi',
		repo: 'Json2Table',
	},
	urls: [
		'https://github.com/SiakHooi/Json2Table/releases/download/v{version}/json2table_{version}_Windows_x86_64.zip',
		'https://github.com/SiakHooi/Json2Table/releases/download/v{version}/json2table_{version}_Windows_arm64.zip',
		'https://github.com/SiakHooi/Json2Table/releases/download/v{version}/json2table_{version}_Windows_i386.zip',
	],
});
