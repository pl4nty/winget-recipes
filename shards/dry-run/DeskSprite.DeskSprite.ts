export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://desksprite.com/client/latest/download'],
		regex: /DeskSprite-(\d+(?:\.\d+)+)/i,
	},
});
