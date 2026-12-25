export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devonmochi',
		repo: 'byetype',
	},
	urls: [
		'https://github.com/devonmochi/byetype/releases/download/v{version}/ByeType_{version}_x64-setup.exe',
		'https://github.com/devonmochi/byetype/releases/download/v{version}/ByeType_{version}_x64_en-US.msi',
	],
});
