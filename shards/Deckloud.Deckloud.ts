export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hweihwang',
		repo: 'nextcloud-deck-desktop-releases',
	},
	urls: [
		'https://github.com/hweihwang/nextcloud-deck-desktop-releases/releases/download/v{version}/win-x64-Deckloud-portable.zip',
	],
});
