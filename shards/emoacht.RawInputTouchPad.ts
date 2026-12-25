export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emoacht',
		repo: 'RawInput.Touchpad',
		method: 'api-sort',
		assetRegex: /^(?:RawInput\-Touchpad\d+\.zip)$/i,
	},
});
