export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuestPDF',
		repo: 'QuestPDF.CompanionApp',
	},
	urls: [
		'https://github.com/QuestPDF/QuestPDF.CompanionApp/releases/download/{version}/questpdf_companion-{version}-windows.msix',
	],
});
