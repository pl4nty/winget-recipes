export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lnxwizard',
		repo: 'SkyNotepad',
		method: 'api-latest',
		assetRegex: /^AlperAkca79\.SkyNotepad_\d+(?:[._]\d+)*_cp\d+(?:[._]\d+)*jw\d+(?:[._]\d+)*n\d+(?:[._]\d+)*r\.msixbundle$/i,
	},
});
