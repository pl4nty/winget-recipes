export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenNBS',
		repo: 'NoteBlockStudio',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
