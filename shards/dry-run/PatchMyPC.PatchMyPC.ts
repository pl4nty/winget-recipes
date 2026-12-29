export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://homeupdater.patchmypc.com/public/PatchMyPC_HomeUpdater_Production_Updates.txt',
		regex: /ctVersion\s*=\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://homeupdater.patchmypc.com/public/PatchMyPC-HomeUpdater.msi'],
});
