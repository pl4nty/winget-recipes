export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://www.robotvirtualworlds.com/files/curriculum/RVWLevelPack_CurriculumTables450.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.robotvirtualworlds.com/files/curriculum/RVWLevelPack_CurriculumTables450.exe',
		header: 'etag',
	},
	replace: true,
});
