export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metasequoiaime',
		repo: 'msime-windows',
	},
	urls: [
		'https://github.com/metasequoiaime/msime-windows/releases/download/v{version}/MetasequoiaIME_Setup_v{version}.exe',
	],
});
