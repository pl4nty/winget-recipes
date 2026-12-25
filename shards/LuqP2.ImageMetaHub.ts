export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LuqP2',
		repo: 'Image-MetaHub',
	},
	urls: [
		'https://github.com/LuqP2/Image-MetaHub/releases/download/{github.rawTag}/ImageMetaHub-Setup-{version}.exe',
	],
});
